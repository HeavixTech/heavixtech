import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [countdown, setCountdown] = useState(10);

  // Auto-redirect to home after 10 seconds
  useEffect(() => {
    if (countdown <= 0) {
      navigate('/');
      return;
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown, navigate]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 relative overflow-hidden font-sans">

      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(99,102,241,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.15) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">

        {/* Animated GIF */}
        <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-blue-900/20 mb-8">
          <img
            src="https://cdn.dribbble.com/userupload/21856124/file/original-bb6a0449b3be8477ea3f9c023a4c6293.gif"
            alt="404 Not Found animation"
            className="w-full h-full object-cover"
          />
        </div>

        {/* 404 label */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 mb-4">
          <Search className="h-3.5 w-3.5 text-blue-400" />
          <span className="text-xs font-bold text-blue-300 uppercase tracking-widest">Page Not Found</span>
        </div>

        {/* Title */}
        <h1 className="text-6xl sm:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-100 to-violet-300 mb-4 leading-none tracking-tight">
          404
        </h1>

        {/* Description */}
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-2 max-w-md">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Path display */}
        <p className="text-xs text-gray-600 font-mono bg-white/5 border border-white/10 px-3 py-1 rounded-full mb-8">
          {location.pathname}
        </p>

        {/* Auto redirect */}
        <p className="text-sm text-gray-500 mb-6">
          Redirecting to home in{' '}
          <span className="font-bold text-blue-400">{countdown}s</span>…
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl border border-white/10 text-gray-300 hover:bg-white/5 text-sm font-bold transition-all duration-200 hover:border-white/20"
          >
            <ArrowLeft className="h-4 w-4" /> Go Back
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/20 transition-all duration-200 active:scale-95"
          >
            <Home className="h-4 w-4" /> Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
