const BACKEND_URL_KEY = "APP_URL";
const PASSWORD_KEY = "ADMIN_PASSWORD";

export const DEFAULT_BACKEND_URL = "http://localhost:8000";

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Private browsing or blocked storage. Session continues in memory only.
  }
}

export const getBackendUrl = () => read(BACKEND_URL_KEY) || DEFAULT_BACKEND_URL;
export const getPassword = () => read(PASSWORD_KEY);
export const isAuthenticated = () => getPassword() !== null;

export function signIn(backendUrl: string, password: string) {
  write(BACKEND_URL_KEY, backendUrl);
  write(PASSWORD_KEY, password);
}

export function signOut() {
  try {
    localStorage.removeItem(PASSWORD_KEY);
  } catch {
    // Nothing to clear.
  }
}
