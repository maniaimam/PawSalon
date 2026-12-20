import { useAuth } from '../../auth/AuthProvider';

export default function Dashboard() {
  const { role } = useAuth();

  return (
    <div>
      <h2 className="text-lg font-semibold">Dashboard</h2>
      {!role && (
        <p className="text-sm text-gray-600">Your account doesn't have a role yet. Ask a manager to assign one.</p>
      )}
    </div>
  );
}
