import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthProvider';

export function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <div className="p-8">Loading...</div>;
  if (!user) return <Navigate to="/" replace state={{ from: location }} />;
  return <Outlet />;
}

export function RequireRole({ roles }) {
  const { role } = useAuth();

  if (!roles.includes(role)) return <Navigate to="/forbidden" replace />;
  return <Outlet />;
}
