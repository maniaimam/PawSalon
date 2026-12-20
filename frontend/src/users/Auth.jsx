import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { authClient } from '../lib/neon';
import { useAuth } from '../auth/AuthProvider';
import { MOCK_AUTH } from '../auth/mockAuth';
import { ALL_ROLES } from '../auth/roles';


function PawMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" aria-hidden="true">
      <circle cx="5.5" cy="10.5" r="2.2" />
      <circle cx="9.8" cy="6" r="2.2" />
      <circle cx="14.2" cy="6" r="2.2" />
      <circle cx="18.5" cy="10.5" r="2.2" />
      <path d="M12 11.2c-3.2 0-6 3.1-6 5.5 0 2 1.7 3.1 3.3 3.1 1.1 0 1.8-.5 2.7-.5s1.6.5 2.7.5c1.6 0 3.3-1.1 3.3-3.1 0-2.4-2.8-5.5-6-5.5z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <span className="w-7 h-7 rounded-full bg-white text-[#2B7A73] grid place-items-center font-bold shrink-0">
      ✓
    </span>
  );
}

export function Auth() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { user, loading, refresh, signInAsMock } = useAuth();

  if (loading) return <div className="p-8">Loading...</div>;
  if (user) return <Navigate to="/dashboard" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const result = isSignUp
      ? await authClient.signUp.email({
          name: fullName || email.split('@')[0] || 'User',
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

  const inputClassName = 'w-full min-h-[44px] border border-[#C3D0CC] rounded-lg px-3 py-2 focus:outline-none focus:border-[#2B7A73] focus:ring-4 focus:ring-[#CFE7E3]';

  return (
    <div className="min-h-screen grid md:grid-cols-[1.05fr_1fr] bg-white text-[#1D2B29]">
      <section className="bg-[linear-gradient(160deg,#DDEEEA_0%,#EEF5F3_60%,#F8F3E8_100%)] p-7 md:p-12 flex flex-col justify-between gap-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#2B7A73] grid place-items-center">
            <PawMark />
          </div>
          <span className="text-xl font-extrabold tracking-tight">PawSalon</span>
        </div>
        <div>
          <h1 className="text-3xl md:text-[40px] leading-tight font-extrabold tracking-tight max-w-md">
            Your whole grooming day, in one place.
          </h1>
          <ul className="hidden md:flex flex-col gap-4 mt-6 text-[17px] text-[#44554F]">
            <li className="flex items-center gap-3"><CheckIcon /> Customers, dogs and grooming notes</li>
            <li className="flex items-center gap-3"><CheckIcon /> Booking that stops double-bookings</li>
            <li className="flex items-center gap-3"><CheckIcon /> A clear schedule for every groomer</li>
          </ul>
        </div>
        <p className="text-sm text-[#5B6C68]">PawSalon for small dog grooming salons</p>
      </section>

      <section className="flex items-center justify-center px-5 py-10">
        <div className="w-full max-w-[420px] flex flex-col gap-5">
          <div className="grid grid-cols-2 bg-[#EDF2F0] rounded-xl p-1 gap-1">
            <button
              type="button"
              onClick={() => setIsSignUp(false)}
              className={!isSignUp ? 'min-h-[42px] rounded-lg bg-white font-semibold shadow-sm' : 'min-h-[42px] rounded-lg font-semibold text-[#44554F]'}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => setIsSignUp(true)}
              className={isSignUp ? 'min-h-[42px] rounded-lg bg-white font-semibold shadow-sm' : 'min-h-[42px] rounded-lg font-semibold text-[#44554F]'}
            >
              Create account
            </button>
          </div>

          <div>
            <h2 className="text-[28px] font-extrabold">
              {isSignUp ? 'Create your account' : 'Welcome back'}
            </h2>
            <p className="text-[#5B6C68] mt-1">
              {isSignUp
                ? 'New accounts start as Receptionist. An admin can change your role later.'
                : "Log in to see today's schedule."}
            </p>
          </div>

          {error && (
            <p className="text-sm text-[#B2382E] bg-[#FDECEA] border border-[#F3C6C1] rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isSignUp && (
              <div>
                <label className="block text-sm font-semibold mb-1" htmlFor="fullName">Full name</label>
                <input
                  id="fullName"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={inputClassName}
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="email">
                {isSignUp ? 'Work email' : 'Email'}
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@pawsalon.demo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClassName}
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClassName}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                minLength={isSignUp ? 8 : undefined}
                required
              />
              {isSignUp && (
                <p className="text-[13px] text-[#5B6C68] mt-1">At least 8 characters.</p>
              )}
            </div>

            <button
              type="submit"
              className="min-h-[44px] bg-[#2B7A73] hover:bg-[#1E5F59] text-white font-semibold rounded-lg"
            >
              {isSignUp ? 'Create account' : 'Log in'}
            </button>
          </form>

          {MOCK_AUTH && (
            <div className="border-t border-[#C3D0CC] pt-5 flex flex-col gap-3">
              <p className="text-sm font-semibold text-[#5B6C68]">Dev mock login: sign in as</p>
              <div className="grid grid-cols-2 gap-2">
                {ALL_ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => signInAsMock(role)}
                    className="min-h-[40px] border border-[#2B7A73] text-[#2B7A73] hover:bg-[#EDF2F0] font-semibold rounded-lg capitalize"
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}