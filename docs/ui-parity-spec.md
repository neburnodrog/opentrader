# UI parity spec

Rebuild of the OpenTrader web UI as an open-source package in `web/`, replacing the
prebuilt bundle in `app/frontend` that is produced from the private `pro` submodule.

This document records what was observed from the running app on 2026-10-04 and what
was read from `packages/trpc` (Apache-2.0). It does not derive from the private UI source.

## Transport contract

Observed against `http://localhost:8000`.

- Endpoint: `POST|GET /api/trpc/<procedure>`
- Link: `httpBatchLink`. Several procedures combine into one request, comma separated:
  `GET /api/trpc/symbol.price,gridBot.formOptions,exchangeAccount.list?batch=1`
- Transformer: superjson. Input is indexed by position:
  `?input={"0":{"json":{...}},"1":{"json":null,"meta":{"values":["undefined"]}}}`
- Queries use GET, mutations use POST.
- Auth: `Authorization: <admin password>` header, compared by `===` against
  `process.env.ADMIN_PASSWORD` in `packages/bot/src/trpc.ts`. No hashing, no TLS.
- Backend base URL is stored in `localStorage` and defaults to `http://localhost:8000`.

## Router surface

Ten namespaces from `packages/trpc/src/routers/appRouter.ts`:

| Namespace | Procedures |
| --- | --- |
| `bot` | list, getOne, create, update, delete, start, stop, backtest, orders, getBotLogs, getStrategies, activeSmartTrades, openSmartTrades, pendingSmartTrades, completedSmartTrades |
| `gridBot` | list, getOne, create, update, formOptions |
| `dcaBot` | list, getOne, create, update, getTrades, formOptions |
| `exchangeAccount` | list, getOne, create, update, delete, check |
| `smartTrade` | list, infiniteList, getOne |
| `order` | openOrders, closedOrders, infiniteOrders |
| `symbol` | list, getOne, price |
| `candles` | list |
| `exchange` | getAssets, getTicker |
| `public` | healhcheck (spelling is upstream) |

Every input is a Zod schema under the matching `*/schema.ts`. `AppRouter` is exported
from `packages/trpc`, so the client gets end-to-end types by importing the type only.

## Routes

Hash routing. Confirmed by navigation:

- `#/dashboard/login`
- `#/dashboard/bot`
- `#/dashboard/strategies`
- `#/dashboard/accounts`
- `#/dashboard/settings`
- `#/dashboard/grid-bot/create`

Not yet confirmed: DCA and custom bot create routes, bot detail route.

## Observed call sequences

Accounts page:
1. `exchangeAccount.list`
2. On create: `POST exchangeAccount.create`, then `exchangeAccount.list` refetch.

Bots page:
1. `bot.list,exchangeAccount.list` batched.
2. Empty state gates on having an exchange account.

Grid bot create page:
1. `symbol.list` with `{exchangeCode, isDemoAccount}`
2. `symbol.price` with `{symbolId, isDemoAccount}`
3. `gridBot.formOptions` with `{symbolId, isDemoAccount}`
4. `symbol.getOne`
5. `candles.list` with `{exchangeCode, symbol, barSize, since, limit, isDemoAccount}`,
   refetched with an earlier `since` as the chart scrolls back.

## Behaviour notes

- Exchange accounts have a Real/Paper toggle. Paper hides the API key, secret, and
  password fields and routes to `PaperExchange`, so no credentials are needed.
- Bot creation offers Grid, DCA, and Custom.
- The existing UI uses MUI Joy. The rebuild is not bound to that choice.

## Out of scope

The private bundle's component code and visual design are not reproduced. Parity here
means covering the same API surface and user tasks.
