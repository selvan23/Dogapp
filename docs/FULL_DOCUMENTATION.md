# Dog Super App - Full Documentation

## 1. What this repository is
This is a Yarn workspace monorepo for a React Native micro-frontend-style Super App.

The app is split into:
- One host/root app (`packages/mobile-app`)
- Four domain services (`dog-feed-service`, `dog-dating-service`, `dog-shop-service`, `dog-health-service`)
- Shared packages (`shared-core`, `shared-ui`, `shared-types`, `shared-features`, `shared-config`)

## 2. Root app (main answer)
The root app is `packages/mobile-app`.

It is the container that:
- Boots the application
- Loads service modules (remote first, local fallback)
- Registers services
- Renders the currently active service navigator
- Handles cross-service navigation switching

## 3. Package map
### Host
- `packages/mobile-app`: Super App host/container

### Services
- `packages/dog-feed-service`: Feed domain
- `packages/dog-dating-service`: Dating domain
- `packages/dog-shop-service`: Shop domain
- `packages/dog-health-service`: Health domain

### Shared
- `packages/shared-core`: core runtime utilities (navigation bridge, mock data store, infra helpers)
- `packages/shared-ui`: theme tokens + reusable UI components
- `packages/shared-types`: shared TS contracts (`ServiceModule`, domain model types)
- `packages/shared-features`: optional reusable business features
- `packages/shared-config`: lint/typescript/prettier shared config

## 4. Startup flow (step-by-step)
### Step 1: Native entry
- `packages/mobile-app/index.js` registers React component with `AppRegistry.registerComponent`.

### Step 2: App component
- `packages/mobile-app/App.tsx` renders `<AppRoot />`.

### Step 3: Bootstrap in AppRoot
- File: `packages/mobile-app/src/app/AppRoot.tsx`
- On mount, it calls `loadServices()` to load service modules.
- While loading, a full-screen `ActivityIndicator` is shown.

### Step 4: Service loading strategy
- File: `packages/mobile-app/src/bootstrap/loadServices.ts`
- Attempts to load remote modules using Re.Pack federation (`@callstack/repack/client`).
- Remote targets come from `packages/mobile-app/src/federation/remotes.ts`.
- If no remote modules are resolved, it falls back to local services from `packages/mobile-app/src/bootstrap/registerServices.ts`.

### Step 5: Registry build
- File: `packages/mobile-app/src/app/ServiceRegistry.ts`
- `AppRoot` registers all loaded services and keeps them sorted by tab `order`.

### Step 6: Theme + seeded mock data
- File: `packages/mobile-app/src/theme/ThemeProviderBridge.tsx`
- Wraps app with `DogThemeProvider` (`@dogapp/shared-ui`).
- Seeds domain mock data into `mockDataStore` (`packages/shared-core/src/mocks/MockDataStore.ts`).

### Step 7: Root navigation host
- File: `packages/mobile-app/src/app/RootNavigator.tsx`
- Picks the active service key and renders that service’s navigator component.
- Registers a global super-app navigator callback via `registerSuperAppNavigator`.

### Step 8: Cross-service switching
- File: `packages/shared-core/src/navigation/SuperAppNavigation.ts`
- Any service can call `navigateToService('feed' | 'dating' | 'shop' | 'health')`.
- Host `RootNavigator` receives this and swaps the active service screen.

## 5. Service contract
File: `packages/shared-types/src/service-contracts.ts`

Each service exports one `ServiceModule` with:
- `id`
- `version`
- `getTabConfig()`
- `getNavigator()`
- `getDeepLinkPrefixes()`
- optional `getMockDataSeed()`

Current service entry files:
- `packages/dog-feed-service/src/index.ts`
- `packages/dog-dating-service/src/index.ts`
- `packages/dog-shop-service/src/index.ts`
- `packages/dog-health-service/src/index.ts`

## 6. Federation model (micro-frontend behavior)
### Host federation config
- `packages/mobile-app/modulefederation.config.js`
- Declares remotes:
  - `feed` -> `http://localhost:9001/[platform]/remoteEntry.js`
  - `dating` -> `http://localhost:9002/[platform]/remoteEntry.js`
  - `shop` -> `http://localhost:9003/[platform]/remoteEntry.js`
  - `health` -> `http://localhost:9004/[platform]/remoteEntry.js`

### Service federation config example
- `packages/dog-feed-service/modulefederation.config.js`
- Exposes `./ServiceModule` from `./src/index.ts`

### Runtime outcome
- If remote federation servers are up, host can consume remote service modules.
- If they are not available, host still runs using local workspace services.

## 7. Domain/service internal structure
Each domain service follows this pattern:
- `src/index.ts`: exported `ServiceModule`
- `src/navigation/*`: service navigator
- `src/screens/*`: service screens
- `src/components/*`: domain-specific UI
- `src/hooks/*`: data hooks
- `src/services/*`: API layer
- `src/config/env.ts`: environment mapping
- `src/standalone/App.tsx`: standalone boot mode

## 8. Data flow (mock-first in local setup)
### ThemeProviderBridge seeds data
- `packages/mobile-app/src/mocks/superAppMocks.ts` contains seeded mock objects.
- Seed is written into `mockDataStore`.

### Domain APIs read from mock store
Examples:
- `packages/dog-feed-service/src/services/feedApi.ts`
- `packages/dog-dating-service/src/services/datingApi.ts`
- `packages/dog-shop-service/src/services/shopApi.ts`
- `packages/dog-health-service/src/services/healthApi.ts`

When `USE_MOCK_API=true` in a service env config:
- API returns seeded mock data if present
- otherwise returns built-in fallback sample data

## 9. Environment strategy
Root + service env files exist:
- `.env`
- `.env.feed`
- `.env.dating`
- `.env.shop`
- `.env.health`

Each service maps vars in its own `src/config/env.ts`.
Example:
- `packages/dog-feed-service/src/config/env.ts`

## 10. UI and design system
Shared UI lives in `packages/shared-ui`:
- Theme provider: `src/theme/DogThemeProvider.tsx`
- Tokens: `src/tokens/*`
- Components: `src/components/*`

Notable cross-domain components:
- `DomainBottomMenu`
- `GreetingHeader`
- `DealCard`
- `ProductCard`
- `MatchCard`
- `HealthSummaryCard`

## 11. Run modes
### Embedded super app mode (main mode)
From repo root:
1. `yarn install`
2. `yarn start`
3. `yarn android` or `yarn ios`

This runs `@dogapp/mobile-app` as the root app.

### Re.Pack federation dev mode
From repo root:
- `yarn start:repack:ios`
- or `yarn start:repack:android`

This starts host + all remotes on ports `9000` to `9004`.

### Standalone service mode
Each service has standalone entry:
- `packages/dog-feed-service/src/standalone/App.tsx`
- `packages/dog-dating-service/src/standalone/App.tsx`
- `packages/dog-shop-service/src/standalone/App.tsx`
- `packages/dog-health-service/src/standalone/App.tsx`

Each service package can be run independently with its own `android`, `ios`, and `start` scripts.

## 12. Testing, linting, type checks
From repo root:
- `yarn lint`
- `yarn test`
- `yarn typecheck`

Notes:
- Host package has Jest setup (`packages/mobile-app/jest.config.js` and `__tests__/App.test.tsx`).
- Service packages currently have placeholder `test` scripts (`echo 'no tests ...'`).

## 13. Key files to understand first
If you are new to this codebase, read these in order:
1. `README.md`
2. `docs/ARCHITECTURE.md`
3. `packages/mobile-app/src/app/AppRoot.tsx`
4. `packages/mobile-app/src/bootstrap/loadServices.ts`
5. `packages/mobile-app/src/app/RootNavigator.tsx`
6. `packages/shared-types/src/service-contracts.ts`
7. One service `src/index.ts` (for example `packages/dog-feed-service/src/index.ts`)
8. One service screen + hook + API (for example Feed Home + `useFeedItems` + `feedApi`)

## 14. Practical summary
- Root app: `packages/mobile-app`
- App boot path: `index.js` -> `App.tsx` -> `AppRoot` -> `loadServices` -> `RootNavigator`
- Service modules are plug-ins implementing `ServiceModule`
- Cross-service navigation is centralized in `shared-core` super app navigation bridge
- Re.Pack enables remote module loading, with local fallback for reliability
