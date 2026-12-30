import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../store.js';

export default function AuthPage({ mode }) {
  const { token, login } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isRegister = mode === 'register';
  if (token) return <Navigate to="/" replace />;

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return login(data);
      setError(data.error || 'Something went wrong. Try again.');
    } catch {
      setError('Could not reach the server');
    }
    setBusy(false);
  }

  const input = 'w-full rounded border p-2';
  return (
    <form onSubmit={submit} className="mx-auto mt-10 max-w-sm space-y-3 p-4">
      <h1 className="text-2xl font-bold">{isRegister ? 'Create account' : 'Log in'}</h1>
      {isRegister && <input name="name" placeholder="Name" required minLength={2} maxLength={30} className={input} />}
      <input name="email" type="email" placeholder="Email" required className={input} />
      <input name="password" type="password" placeholder="Password (8+ characters)" required minLength={8} className={input} />
      {error && <p className="text-red-600">{error}</p>}
      <button disabled={busy} className="w-full rounded bg-indigo-600 p-2 text-white disabled:opacity-50">{isRegister ? 'Register' : 'Log in'}</button>
      <Link to={isRegister ? '/login' : '/register'} className="block text-center underline">
        {isRegister ? 'I already have an account' : 'Create an account'}
      </Link>
    </form>
  );
}
