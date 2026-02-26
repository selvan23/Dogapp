import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import {useAuth} from './AuthContext';

interface AuthEntryScreenProps {
  appLabel?: string;
  enableDogAppLogin?: boolean;
}

export function AuthEntryScreen({
  appLabel = 'App',
  enableDogAppLogin = true
}: AuthEntryScreenProps) {
  const {login, verifyOtp, isHydrating} = useAuth();
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [otp, setOtp] = React.useState('');
  const [isOtpStep, setIsOtpStep] = React.useState(false);
  const [dogAppInstalled, setDogAppInstalled] = React.useState(false);

  React.useEffect(() => {
    let active = true;

    async function checkDogAppInstall() {
      if (!enableDogAppLogin) {
        setDogAppInstalled(false);
        return;
      }

      try {
        const installed = await Linking.canOpenURL('dogapp://auth');
        if (active) {
          setDogAppInstalled(installed);
        }
      } catch {
        if (active) {
          setDogAppInstalled(false);
        }
      }
    }

    checkDogAppInstall();

    return () => {
      active = false;
    };
  }, [enableDogAppLogin]);

  const handleDogAppLogin = React.useCallback(async () => {
    await login('dogapp-user');
    const ok = await verifyOtp('1234');
    if (!ok) {
      Alert.alert('Login failed', 'Unable to complete DogApp login.');
    }
  }, [login, verifyOtp]);

  const handleMobileLogin = React.useCallback(async () => {
    const normalizedMobile = mobileNumber.trim();
    if (!normalizedMobile) {
      Alert.alert('Mobile number required', 'Please enter a mobile number to continue.');
      return;
    }

    await login(normalizedMobile);
    setIsOtpStep(true);
  }, [login, mobileNumber]);

  const handleVerifyOtp = React.useCallback(async () => {
    const ok = await verifyOtp(otp);
    if (!ok) {
      Alert.alert('Invalid OTP', 'Use OTP 1234 for this demo login.');
    }
  }, [otp, verifyOtp]);

  if (isHydrating) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>{appLabel} Login</Text>
        <Text style={styles.subtitle}>Sign in once to continue.</Text>

        {dogAppInstalled ? (
          <>
            <Pressable style={styles.dogAppButton} onPress={handleDogAppLogin}>
              <Text style={styles.dogAppButtonText}>Login via DogApp</Text>
            </Pressable>
            <Text style={styles.orText}>or</Text>
          </>
        ) : null}

        <TextInput
          value={mobileNumber}
          onChangeText={setMobileNumber}
          keyboardType="phone-pad"
          placeholder="Enter mobile number"
          editable={!isOtpStep}
          style={[styles.input, isOtpStep && styles.inputDisabled]}
        />

        {!isOtpStep ? (
          <Pressable style={styles.button} onPress={handleMobileLogin}>
            <Text style={styles.buttonText}>Send OTP</Text>
          </Pressable>
        ) : (
          <>
            <TextInput
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              placeholder="Enter OTP"
              style={styles.input}
            />
            <Pressable style={styles.button} onPress={handleVerifyOtp}>
              <Text style={styles.buttonText}>Verify OTP</Text>
            </Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {flex: 1, backgroundColor: '#F4F7FC'},
  loadingContainer: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 12
  },
  title: {fontSize: 24, fontWeight: '700', color: '#141C2E'},
  subtitle: {marginBottom: 8, color: '#455468'},
  dogAppButton: {
    backgroundColor: '#0E7A35',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12
  },
  dogAppButtonText: {color: '#FFFFFF', fontWeight: '700'},
  orText: {alignSelf: 'center', color: '#627186', fontWeight: '600'},
  input: {
    borderWidth: 1,
    borderColor: '#D2D8E2',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12
  },
  inputDisabled: {opacity: 0.65},
  button: {
    backgroundColor: '#145A9E',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12
  },
  buttonText: {color: '#FFFFFF', fontWeight: '600'}
});
