import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { authClient } from '../lib/neon';
import { useAuth } from '../auth/AuthProvider';
import { MOCK_AUTH } from '../auth/mockAuth';
import { ALL_ROLES } from '../auth/roles';

export function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { user, loading, refresh, signInAsMock } = useAuth();

  if (loading) return <div className="p-8">Loading...</div>;
  if (user) return <Navigate to="/dashboard" replace />;

  if (MOCK_AUTH) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="flex flex-col gap-4 w-80">
          <h1 className="text-2xl font-bold">Sign in (mock)</h1>
          {ALL_ROLES.map((role) => (
            <button
              key={role}
              onClick={() => signInAsMock(role)}
              className="bg-black text-white p-2 rounded capitalize"
            >
              {role}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const result = isSignUp
      ? await authClient.signUp.email({
          name: email.split('@')[0] || 'User',
          email,
          password,
        })
      : await authClient.signIn.email({ email, password });

    if (result.error) {
      setError(result.error.message);
      return;
    }

    await refresh();
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80">
        <h1 className="text-2xl font-bold">{isSignUp ? 'Sign Up' : 'Sign In'}</h1>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 rounded"
          required
        />
        <button type="submit" className="bg-black text-white p-2 rounded">
          {isSignUp ? 'Sign Up' : 'Sign In'}
        </button>
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-sm underline"
        >
          {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
        </button>
      </form>
    </div>
  );
}