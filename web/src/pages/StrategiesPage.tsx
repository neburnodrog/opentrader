import { useQuery } from "@tanstack/react-query";
import { useTRPC } from "../lib/trpc.js";

export function StrategiesPage() {
  const trpc = useTRPC();
  const strategies = useQuery(trpc.bot.getStrategies.queryOptions());

  if (strategies.isLoading) return <p>Loading strategies...</p>;
  if (strategies.error) return <p className="error">{strategies.error.message}</p>;

  const rows = Object.values(strategies.data ?? {}).filter((strategy) => !strategy.hidden);

  return (
    <section>
      <h1>Strategies</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((strategy) => (
            <tr key={strategy.name}>
              <td>{strategy.displayName || strategy.name}</td>
              <td>{strategy.description}</td>
              <td>{strategy.isCustom ? "Custom" : "Built-in"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
