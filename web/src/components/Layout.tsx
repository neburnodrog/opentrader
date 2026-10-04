import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { signOut } from "../lib/auth.js";

const NAV = [
  { to: "/bot", label: "Bots" },
  { to: "/strategies", label: "Strategies" },
  { to: "/accounts", label: "Exchange Accounts" },
  { to: "/settings", label: "Settings" },
];

export function Layout() {
  const navigate = useNavigate();

  return (
    <div className="shell">
      <header className="topbar">
        <span className="brand">OpenTrader</span>
        <nav>
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? "active" : "")}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => {
            signOut();
            navigate("/login", { replace: true });
          }}
        >
          Sign out
        </button>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
