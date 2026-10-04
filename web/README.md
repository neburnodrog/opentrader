# @opentrader/web

Open-source replacement for the OpenTrader web UI.

The UI that ships in `app/frontend` is built from the private `pro` submodule, which
most contributors cannot access. This package rebuilds that interface against the
Apache-2.0 tRPC API in `packages/trpc`.

## Why this exists

`packages/trpc` exports `AppRouter`, so the client gets end-to-end types by importing
a type alone. The API, not the private bundle, is the contract. See
`docs/ui-parity-spec.md` for the observed transport details and the parity checklist.

## Develop

```bash
# Terminal 1: the backend daemon on port 8000
./bin/cli.sh up

# Terminal 2: the UI with hot reload
pnpm --filter @opentrader/web dev
```

Log in with the `ADMIN_PASSWORD` from the root `.env`.

## Build

```bash
pnpm --filter @opentrader/web build
```

Output goes to `app/frontend`, which the daemon serves as static files. That
overwrites the bundle committed from the `pro` submodule.

## Status

Working: login, bots list, exchange accounts list, strategies list, settings.

Not built yet: bot creation (grid, DCA, custom), bot detail with orders and smart
trades, candle charts, backtesting, exchange account mutations.
