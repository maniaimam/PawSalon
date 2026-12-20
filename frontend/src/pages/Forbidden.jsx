import { Link } from 'react-router-dom';

export default function Forbidden() {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-lg font-semibold">You don't have access to this page</h2>
      <Link to="/dashboard" className="text-sm underline">Back to dashboard</Link>
    </div>
  );
}
