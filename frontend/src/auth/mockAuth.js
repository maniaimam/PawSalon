import { isRole } from './roles';

// Local-only auth for testing routes without Neon or the backend.
// Enabled with VITE_AUTH_MOCK=true, and never in a production build.
export const MOCK_AUTH = import.meta.env.DEV && import.meta.env.VITE_AUTH_MOCK === 'true';

const KEY = 'pawsalon.mockRole';

export function getMockSession() {
  let role = null;
  try {
    role = localStorage.getItem(KEY);
  } catch {
    // storage unavailable
  }
  if (!isRole(role)) return { user: null, role: null };
  return { user: { id: `mock-${role}`, email: `${role}@pawsalon.dev` }, role };
}

export function setMockRole(role) {
  try {
    if (role) localStorage.setItem(KEY, role);
    else localStorage.removeItem(KEY);
  } catch {
    // storage unavailable
  }
}
