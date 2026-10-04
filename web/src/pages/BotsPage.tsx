import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "../lib/trpc.js";

export function BotsPage() {
  const trpc = useTRPC();
  const bots = useQuery(trpc.bot.list.queryOptions());

  if (bots.isLoading) return <p>Loading bots...</p>;
  if (bots.error) return <p className="error">{bots.error.message}</p>;

  const rows = bots.data ?? [];

  return (
    <section>
      <h1>Bots</h1>
      {rows.length === 0 ? (
        <p>No bots yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Strategy</th>
              <th>Symbol</th>
              <th>Running</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((bot) => (
              <tr key={bot.id}>
                <td>{bot.id}</td>
                <td>{bot.name}</td>
                <td>{bot.template}</td>
                <td>{bot.symbol}</td>
                <td>{bot.enabled ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
