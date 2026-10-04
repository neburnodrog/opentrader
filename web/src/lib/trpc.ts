import { createTRPCClient, httpBatchLink } from "@trpc/client";
import { createTRPCContext } from "@trpc/tanstack-react-query";
import superjson from "superjson";
import type { AppRouter } from "@opentrader/trpc";
import { getBackendUrl, getPassword } from "./auth.js";

export const { TRPCProvider, useTRPC } = createTRPCContext<AppRouter>();

export function createClient() {
  return createTRPCClient<AppRouter>({
    links: [
      httpBatchLink({
        url: `${getBackendUrl()}/api/trpc`,
        transformer: superjson,
        headers() {
          const password = getPassword();
          return password ? { Authorization: password } : {};
        },
      }),
    ],
  });
}
