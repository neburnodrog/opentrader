import { getBackendUrl } from "../lib/auth.js";

export function SettingsPage() {
  return (
    <section>
      <h1>Settings</h1>
      <dl>
        <dt>Backend URL</dt>
        <dd>{getBackendUrl()}</dd>
      </dl>
    </section>
  );
}
