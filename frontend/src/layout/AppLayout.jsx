import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { ACCESS } from '../auth/roles';
import { MOCK_AUTH } from '../auth/mockAuth';

// Header links. Add an entry when you add a top-level page; `roles` decides who sees it.
const NAV = [
  { to: '/dashboard', label: 'Dashboard', roles: ACCESS.dashboard },
  { to: '/book', label: 'Book', roles: ACCESS.guest },
  { to: '/pets', label: 'My pets', roles: ACCESS.guest },
  { to: '/appointments', label: 'My appointments', roles: ACCESS.guest },
  { to: '/front-desk', label: 'Front desk', roles: ACCESS.frontDesk, end: true },
  { to: '/front-desk/customers', label: 'Customers', roles: ACCESS.frontDesk },
  { to: '/schedule', label: 'Schedule', roles: ACCESS.schedule },
  { to: '/manage', label: 'Manage', roles: ACCESS.manage },
];

export default function AppLayout() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold">PawSalon</h1>
          <nav className="flex gap-4 text-sm">
            {NAV.filter((item) => item.roles.includes(role)).map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'font-semibold underline' : '')}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {user?.email}
            {role && ` · ${role}`}
            {MOCK_AUTH && ' (mock)'}
          </span>
          <button onClick={handleSignOut} className="border px-3 py-1.5 rounded text-sm">
            Sign Out
          </button>
        </div>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
