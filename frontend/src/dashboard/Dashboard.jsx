import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authClient } from '../lib/neon';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    authClient.getSession().then(({ data }) => {
      if (!data?.session) {
        navigate('/');
      } else {
        setUser(data.user);
      }
      setLoading(false);
    });
  }, [navigate]);

  const handleSignOut = async () => {
    await authClient.signOut();
    navigate('/');
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <h1 className="text-xl font-bold">PawSalon Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{user?.email}</span>
          <button onClick={handleSignOut} className="border px-3 py-1.5 rounded text-sm">
            Sign Out
          </button>
        </div>
      </header>

      <main className="p-6">
        {}
      </main>
    </div>
  );
}