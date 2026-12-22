import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_BASE } from '../../config/api';
import { setAdminSession } from '../../config/adminSession';

export default function OwnerSetup({ token, onCancel }) {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (pending) return;
    if (Array.from(password).length < 16 || new TextEncoder().encode(password).length > 72) {
      setError('Use at least 16 characters and at most 72 UTF-8 bytes.');
      return;
    }
    if (password !== confirmation) {
      setError('The passwords do not match.');
      return;
    }
    setPending(true);
    setError('');
    try {
      const endpoint = new URL(`${API_BASE}/auth/setup`);
      if (endpoint.protocol !== 'https:') throw new Error('Secure setup is unavailable.');
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ setupToken: token, password }),
        redirect: 'error',
        credentials: 'omit',
        cache: 'no-store',
        signal: AbortSignal.timeout(75_000),
      });
      const data = await response.json().catch(() => null);
      if (response.status === 201 && data?.success === true && setAdminSession(data)) {
        setPassword('');
        setConfirmation('');
        navigate('/admin', { replace: true });
        return;
      }
      if (response.status === 429) setError('Too many attempts. Wait a few minutes before trying again.');
      else if (response.status === 400) setError('Use at least 16 characters and at most 72 UTF-8 bytes.');
      else if (response.status === 401) setError('This setup link is expired, invalid, or has already been used.');
      else setError('Setup could not be confirmed. Try signing in before requesting another setup link.');
    } catch {
      setError('Setup could not be confirmed. Try signing in before requesting another setup link.');
    } finally {
      setPending(false);
    }
  }

  const field = 'block w-full mt-1 rounded-lg border border-gray-300 px-3 py-2 text-gray-900';
  return (
    <main className="min-h-screen grid place-items-center bg-slate-50 p-6">
      <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
        <h1 className="text-xl font-bold text-gray-900">Set your HeavixTech admin password</h1>
        <p className="mt-2 text-sm text-gray-600">This setup link works once. Choose a unique password and keep it in your password manager.</p>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <label className="block text-sm font-semibold text-gray-800">
            New password
            <input className={field} type="password" name="new-password" autoComplete="new-password"
              required minLength={16} value={password} onChange={(event) => setPassword(event.target.value)} />
          </label>
          <label className="block text-sm font-semibold text-gray-800">
            Confirm new password
            <input className={field} type="password" name="confirm-password" autoComplete="new-password"
              required minLength={16} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} />
          </label>
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={pending} className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {pending ? 'Setting password…' : 'Set password and sign in'}
          </button>
          <button type="button" disabled={pending} onClick={onCancel} className="ml-3 text-sm text-blue-700 underline">Return to sign-in</button>
        </form>
      </div>
    </main>
  );
}
