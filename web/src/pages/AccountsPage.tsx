import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "../lib/trpc.js";

export function AccountsPage() {
  const trpc = useTRPC();
  const accounts = useQuery(trpc.exchangeAccount.list.queryOptions());

  if (accounts.isLoading) return <p>Loading accounts...</p>;
  if (accounts.error) return <p className="error">{accounts.error.message}</p>;

  const rows = accounts.data ?? [];

  return (
    <section>
      <h1>Exchange Accounts</h1>
      {rows.length === 0 ? (
        <p>No exchange account yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Exchange</th>
              <th>Type</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((account) => (
              <tr key={account.id}>
                <td>{account.id}</td>
                <td>{account.name}</td>
                <td>{account.exchangeCode}</td>
                <td>{account.isPaperAccount ? "Paper" : account.isDemoAccount ? "Demo" : "Real"}</td>
                <td>{account.expired ? "Expired" : "OK"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
