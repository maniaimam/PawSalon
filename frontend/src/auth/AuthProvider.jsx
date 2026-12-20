import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authClient } from '../lib/neon';
import { isRole } from './roles';
import { MOCK_AUTH, getMockSession, setMockRole } from './mockAuth';

const AuthContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000';

async function fetchRole() {
  const token = await authClient.getJWTToken(false);
  const res = await fetch(`${API_URL}/me`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) return null;
  const { role } = await res.json();
  return isRole(role) ? role : null;
}

async function loadSession() {
  if (MOCK_AUTH) return getMockSession();

  const { data } = await authClient.getSession();
  if (!data?.session) return { user: null, role: null };

  // A missing or unknown role means no role-gated pages, never a default role.
  const role = await fetchRole().catch(() => null);
  return { user: data.user, role };
}

export function AuthProvider({ children }) {
  const [state, setState] = useState({ user: null, role: null, loading: true });

  const refresh = useCallback(async () => {
    const session = await loadSession();
    setState({ ...session, loading: false });
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const signInAsMock = useCallback(
    (role) => {
      setMockRole(role);
      return refresh();
    },
    [refresh]
  );

  const signOut = useCallback(async () => {
    if (MOCK_AUTH) setMockRole(null);
    else await authClient.signOut();
    await refresh();
  }, [refresh]);

  return (
    <AuthContext.Provider value={{ ...state, refresh, signOut, signInAsMock }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
