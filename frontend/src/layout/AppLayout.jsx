import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
import { ACCESS } from '../auth/roles';
import { MOCK_AUTH } from '../auth/mockAuth';

// Header links. Add an entry when you add a top-level page; `roles` decides who sees it.
const NAV = [
  { to: '/dashboard', label: 'Daily schedule', roles: ACCESS.dashboard },
  { to: '/appointments', label: 'Appointments', roles: ACCESS.schedule },
  { to: '/front-desk/customers', label: 'Customers', roles: ACCESS.frontDesk },
  { to: '/dogs', label: 'Dogs', roles: ACCESS.schedule },
  { to: '/manage/services', label: 'Services', roles: ACCESS.manage },
  { to: '/manage/staff', label: 'Staff & roles', roles: ACCESS.manage },
];

export default function AppLayout() {
  const { user, role, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  return (  <div className="min-h-screen grid md:grid-cols-[240px_1fr] bg-[#F4F7F6] text-[#1D2B29]">
      <aside className="bg-white border-r border-[#DCE4E1] p-5 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#2B7A73] grid place-items-center text-white font-extrabold">
            P
          </div>
          <span className="text-xl font-extrabold tracking-tight">PawSalon</span>
        </div>

        <nav className="flex flex-col gap-1 text-sm">
          {NAV.filter((item) => item.roles.includes(role)).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? 'rounded-lg bg-[#E1F0ED] text-[#1E5F59] font-semibold px-3 py-2'
                  : 'rounded-lg px-3 py-2 text-[#44554F] hover:bg-[#EDF2F0]'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-3">
          <span className="text-sm text-[#5B6C68]">
            {user?.email}
            {role && ` · ${role}`}
            {MOCK_AUTH && ' (mock)'}
          </span>
          <button
            onClick={handleSignOut}
            className="border border-[#C3D0CC] px-3 py-2 rounded-lg text-sm font-semibold"
          >
            Sign Out
          </button>
        </div>
      </aside>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
