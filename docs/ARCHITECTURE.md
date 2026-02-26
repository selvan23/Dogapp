# Dog Super App Architecture

## How it works
- `packages/mobile-app` is the Super App container.
- Each domain package (`dog-feed-service`, `dog-dating-service`, `dog-shop-service`, `dog-health-service`) exports one `ServiceModule`.
- `mobile-app` imports the modules, registers them, and mounts their navigators in one bottom tab shell.

## Why this is micro-frontend ready
- Each service owns its own `navigation`, `screens`, `components`, `hooks`, `services`, and `config`.
- No domain imports another domain's screen.
- Shared UI and core infra are only consumed from `shared-*` packages.

## Shared design system
- All theme tokens come from `packages/shared-ui/src/tokens`.
- Font family is locked to `Poppins`.
- Reusable UI from screenshots is in `packages/shared-ui/src/components`:
  - `DealCard`
  - `ProductCard`
  - `MatchCard`
  - `HealthSummaryCard`
  - `ServiceShortcutTile`
  - `CategoryIconTile`
  - `DogBottomTabBar`

## Mock data strategy
- `packages/mobile-app/src/mocks/superAppMocks.ts` seeds mock data.
- `ThemeProviderBridge` pushes this data into `shared-core/mockDataStore`.
- Each domain API reads from the store when `USE_MOCK_API=true`.

## Run modes
- Embedded: run `mobile-app` and all service modules appear as tabs.
- Standalone: each service has `src/standalone/App.tsx` that can boot its navigator directly.

## Environment strategy
- Root-level `.env` + per-service env files (`.env.feed`, `.env.dating`, `.env.shop`, `.env.health`).
- Each service maps env values through `src/config/env.ts`.

## CI/CD strategy
- One shared CI pipeline for lint/test/typecheck.
- Service-specific matrix jobs for impacted domain validation.
- Super App and standalone package releases can be split in separate pipelines.
