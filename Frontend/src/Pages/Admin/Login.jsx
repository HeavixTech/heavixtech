import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Lock, Mail, Shield, AlertCircle, RefreshCw, Eye, EyeOff } from 'lucide-react';

import { API_BASE } from '../../config/api';
import { getAdminSession, setAdminSession } from '../../config/adminSession';
import OwnerSetup from './OwnerSetup';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [setupToken, setSetupToken] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fragment = window.location.hash;
    if (fragment.startsWith('#setup=')) {
      const token = fragment.slice('#setup='.length);
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      if (/^[A-Za-z0-9_-]{43}$/.test(token)) setSetupToken(token);
    }
    if (getAdminSession()) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        redirect: 'error',
        credentials: 'omit',
        cache: 'no-store',
        signal: AbortSignal.timeout(75_000),
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success === true && setAdminSession(data)) {
        toast.success('Signed in successfully!');
        navigate('/admin');
      } else {
        if (res.status === 429) setError('Too many sign-in attempts. Try again in a few minutes.');
        else if (res.status === 401) setError('Invalid email or password.');
        else setError('Admin sign-in is unavailable.');
      }
    } catch {
      setError('Could not reach the admin sign-in service.');
    } finally {
      setLoading(false);
    }
  };

  if (setupToken) return <OwnerSetup token={setupToken} onCancel={() => setSetupToken(null)} />;

  return (
    <div
      className="min-h-screen flex items-center justify-center font-sans p-6"
      style={{
        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.055) 1.2px, transparent 1.2px)',
        backgroundSize: '24px 24px',
        backgroundColor: '#f8fafc',
      }}
    >
      <div className="w-full max-w-md animate-fadeInSlide">
        {/* Brand/Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-blue-50 border border-blue-100 text-blue-600 shadow-sm mb-4">
            <Shield className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">
            Heavix<span className="text-blue-600">Tech</span>
          </h2>
          <p className="text-gray-500 text-sm mt-1.5 font-medium">Administrator Control Portal</p>
        </div>

        {/* Login Card */}
        <div className="bg-white/90 backdrop-blur-md border border-gray-150/80 rounded-2xl shadow-xl p-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Sign In</h3>

          {error && (
            <div className="flex items-start gap-2.5 bg-red-50 border border-red-100 rounded-xl p-3.5 mb-6 text-xs font-semibold text-red-600">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email field */}
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="heavixtech@tech.com"
                  className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                  required
                />
              </div>
            </div>

            {/* Password field */}
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white border border-gray-200 rounded-xl pl-10 pr-10 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 h-11 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-200 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 cursor-pointer mt-4"
            >
              {loading ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In to Admin</span>
              )}
            </button>
          </form>
        </div>

        {/* Footer info / hint */}
        <div className="text-center mt-6">
          <p className="text-xs text-gray-400">
            For access support, contact the IT operations team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
