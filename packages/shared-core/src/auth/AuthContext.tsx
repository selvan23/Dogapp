import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren
} from 'react';
import {secureStorage} from '../storage/SecureStorage';

const AUTH_STORAGE_KEY = '@dogapp/auth-state';
const DUMMY_OTP = '1234';

type AsyncStorageShape = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};

type AuthUser = {
  mobileNumber: string;
  loggedInAt: string;
};

type PersistedAuthState = {
  isAuthenticated: boolean;
  user: AuthUser | null;
};

type AuthContextValue = {
  isAuthenticated: boolean;
  user: AuthUser | null;
  isHydrating: boolean;
  login: (mobileNumber: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => Promise<void>;
};

const defaultState: PersistedAuthState = {
  isAuthenticated: false,
  user: null
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getStorage(): AsyncStorageShape {
  try {
    // Use indirect require so Metro does not hard-fail when optional dependency is absent.
    // eslint-disable-next-line no-eval
    const localRequire = (0, eval)('require') as (moduleName: string) => {default?: AsyncStorageShape};
    const asyncStorage = localRequire('@react-native-async-storage/async-storage')?.default;

    if (asyncStorage) {
      return asyncStorage;
    }
  } catch {
    // Fall back to in-memory storage in local/dev environments where AsyncStorage is not linked.
  }

  return secureStorage;
}

export function AuthProvider({children}: PropsWithChildren) {
  const [isAuthenticated, setIsAuthenticated] = useState(defaultState.isAuthenticated);
  const [user, setUser] = useState<AuthUser | null>(defaultState.user);
  const [pendingMobileNumber, setPendingMobileNumber] = useState<string | null>(null);
  const [isHydrating, setIsHydrating] = useState(true);
  const storage = useMemo(getStorage, []);

  const persistAuthState = useCallback(
    async (nextState: PersistedAuthState) => {
      if (!nextState.isAuthenticated || !nextState.user) {
        await storage.removeItem(AUTH_STORAGE_KEY);
        return;
      }

      await storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextState));
    },
    [storage]
  );

  useEffect(() => {
    let isCancelled = false;

    async function hydrate() {
      try {
        const raw = await storage.getItem(AUTH_STORAGE_KEY);
        if (!raw || isCancelled) {
          return;
        }

        const parsed = JSON.parse(raw) as PersistedAuthState;
        if (parsed.isAuthenticated && parsed.user) {
          setIsAuthenticated(true);
          setUser(parsed.user);
        }
      } catch {
        await storage.removeItem(AUTH_STORAGE_KEY);
      } finally {
        if (!isCancelled) {
          setIsHydrating(false);
        }
      }
    }

    hydrate();

    return () => {
      isCancelled = true;
    };
  }, [storage]);

  const login = useCallback(async (mobileNumber: string) => {
    const normalized = mobileNumber.trim();
    setPendingMobileNumber(normalized.length > 0 ? normalized : null);
  }, []);

  const verifyOtp = useCallback(
    async (otp: string) => {
      if (!pendingMobileNumber || otp.trim() !== DUMMY_OTP) {
        return false;
      }

      const nextUser: AuthUser = {
        mobileNumber: pendingMobileNumber,
        loggedInAt: new Date().toISOString()
      };

      setIsAuthenticated(true);
      setUser(nextUser);
      setPendingMobileNumber(null);
      await persistAuthState({isAuthenticated: true, user: nextUser});
      return true;
    },
    [pendingMobileNumber, persistAuthState]
  );

  const logout = useCallback(async () => {
    setIsAuthenticated(false);
    setUser(null);
    setPendingMobileNumber(null);
    await persistAuthState(defaultState);
  }, [persistAuthState]);

  const value = useMemo(
    () => ({
      isAuthenticated,
      user,
      isHydrating,
      login,
      verifyOtp,
      logout
    }),
    [isAuthenticated, user, isHydrating, login, verifyOtp, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}

export type {AuthUser, AuthContextValue};
