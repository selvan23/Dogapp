# Dog Super App Monorepo (React Native CLI)

Yarn workspace monorepo for a micro-frontend-style Dog Super App.

## Packages
- `packages/mobile-app`
- `packages/dog-feed-service`
- `packages/dog-dating-service`
- `packages/dog-shop-service`
- `packages/dog-health-service`
- `packages/shared-ui`
- `packages/shared-core`
- `packages/shared-features`
- `packages/shared-types`
- `packages/shared-config`

## Quick start
1. `yarn install`
2. `yarn start`
3. `yarn android` or `yarn ios`

## Service contract
All services export `ServiceModule` from `@dogapp/shared-types` and are mounted by `mobile-app/src/bootstrap/registerServices.ts`.

## Docs
See `docs/ARCHITECTURE.md`.
For complete end-to-end documentation, see `docs/FULL_DOCUMENTATION.md`.
