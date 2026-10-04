import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";
import { TRPCProvider, createClient } from "./lib/trpc.js";
import { isAuthenticated } from "./lib/auth.js";
import { Layout } from "./components/Layout.js";
import { LoginPage } from "./pages/LoginPage.js";
import { BotsPage } from "./pages/BotsPage.js";
import { AccountsPage } from "./pages/AccountsPage.js";
import { StrategiesPage } from "./pages/StrategiesPage.js";
import { SettingsPage } from "./pages/SettingsPage.js";

function RequireAuth({ children }: { children: React.ReactNode }) {
  return isAuthenticated() ? <>{children}</> : <Navigate to="/login" replace />;
}

export function App() {
  const [queryClient] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false } } }));
  const [trpcClient] = useState(() => createClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TRPCProvider trpcClient={trpcClient} queryClient={queryClient}>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route
              element={
                <RequireAuth>
                  <Layout />
                </RequireAuth>
              }
            >
              <Route path="/bot" element={<BotsPage />} />
              <Route path="/accounts" element={<AccountsPage />} />
              <Route path="/strategies" element={<StrategiesPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/bot" replace />} />
          </Routes>
        </HashRouter>
      </TRPCProvider>
    </QueryClientProvider>
  );
}
