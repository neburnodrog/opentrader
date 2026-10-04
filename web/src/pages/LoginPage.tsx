import { useState, type FormEvent } from "react";
import { DEFAULT_BACKEND_URL, getBackendUrl, signIn } from "../lib/auth.js";

export function LoginPage() {
  const [backendUrl, setBackendUrl] = useState(getBackendUrl() || DEFAULT_BACKEND_URL);
  const [password, setPassword] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    signIn(backendUrl, password);
    // The tRPC client reads credentials at request time, but a reload keeps the
    // base URL and client in sync when the backend URL changed.
    window.location.assign("#/bot");
    window.location.reload();
  }

  return (
    <form className="login" onSubmit={onSubmit}>
      <h1>Welcome Trader</h1>
      <p>Sign in to continue.</p>
      <label>
        Backend URL
        <input value={backendUrl} onChange={(e) => setBackendUrl(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button type="submit" disabled={!password}>
        Log in
      </button>
    </form>
  );
}
