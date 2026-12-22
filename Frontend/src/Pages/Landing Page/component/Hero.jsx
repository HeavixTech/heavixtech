import React, { useEffect, useState } from 'react';
import { Play, Activity, ShieldCheck, Zap, Heart, Terminal, Database } from 'lucide-react';

import { API_BASE } from '../../../config/api';

const HERO_POSTER = '/hero-poster.webp';
const HERO_VIDEO_MEDIA = '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const DEFAULT_HERO_TITLE = 'Custom Software Development and AI Automation';
const DEFAULT_HERO_SUBTITLE = 'HeavixTech builds web and mobile applications, SaaS platforms, and workflow automations that connect with your existing systems.';

const readText = (value) => typeof value === 'string' ? value.trim() : '';

const Hero = () => {
  const [settings, setSettings] = useState(null);
  const [canPlayVideo, setCanPlayVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE}/settings`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) return null;
        return response.json();
      })
      .then((data) => {
        if (!controller.signal.aborted && data && typeof data === 'object') setSettings(data);
      })
      .catch(() => { /* Keep the default copy when settings aren't available. */ });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;

    const desktopMotion = window.matchMedia(HERO_VIDEO_MEDIA);
    const connection = window.navigator.connection;
    const updateVideo = () => {
      const shouldPlay = desktopMotion.matches &&
        !window.navigator.userAgentData?.mobile &&
        !connection?.saveData;
      setCanPlayVideo(shouldPlay);
      if (!shouldPlay) setVideoPlaying(false);
    };

    updateVideo();
    desktopMotion.addEventListener?.('change', updateVideo);
    connection?.addEventListener?.('change', updateVideo);
    return () => {
      desktopMotion.removeEventListener?.('change', updateVideo);
      connection?.removeEventListener?.('change', updateVideo);
    };
  }, []);

  const heroBadge = readText(settings?.heroBadge);
  const heroTitle = readText(settings?.heroTitle) || DEFAULT_HERO_TITLE;
  const heroSubtitle = readText(settings?.heroSubtitle) || DEFAULT_HERO_SUBTITLE;

  const logosRow1 = [
    { name: 'Alef Education', icon: Activity, color: 'text-emerald-500' },
    { name: 'Al Ghurair', icon: ShieldCheck, color: 'text-blue-500' },
    { name: 'Intellirent', icon: Zap, color: 'text-amber-500' },
    { name: 'X-Quic', icon: Terminal, color: 'text-indigo-500' },
    { name: 'Al Jouf', icon: Database, color: 'text-rose-500' },
    { name: 'Recurate', icon: Heart, color: 'text-purple-500' },
    { name: 'Kallidus', icon: Zap, color: 'text-sky-500' },
    { name: 'HoneyBricks', icon: ShieldCheck, color: 'text-orange-500' },
  ];

  const logosRow2 = [
    { name: 'InDrive', icon: ShieldCheck, color: 'text-lime-500' },
    { name: 'Sacred Tails', icon: Activity, color: 'text-violet-500' },
    { name: 'Nishat', icon: Terminal, color: 'text-teal-500' },
    { name: 'Xiaomi', icon: Zap, color: 'text-orange-600' },
    { name: 'CaratCraft', icon: Database, color: 'text-pink-500' },
    { name: 'Interwood', icon: Heart, color: 'text-red-500' },
    { name: 'Eduleaf', icon: Terminal, color: 'text-cyan-500' },
    { name: 'Aesop', icon: ShieldCheck, color: 'text-yellow-600' },
  ];

  return (
    <section className="relative w-full overflow-hidden">
      {/* Video Hero */}
      <div className="relative h-screen w-full flex items-center justify-center bg-slate-950 overflow-hidden">
        <img
          src={HERO_POSTER}
          alt=""
          aria-hidden="true"
          width={1024}
          height={1024}
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        />
        {canPlayVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden="true"
            onPlaying={() => setVideoPlaying(true)}
            onError={() => setVideoPlaying(false)}
            className={`absolute inset-0 w-full h-full object-cover z-0 pointer-events-none ${videoPlaying ? 'opacity-100' : 'opacity-0'}`}
          >
            <source src="/Hero.mp4" type="video/mp4" />
          </video>
        )}

        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background: 'linear-gradient(to top, rgba(2,6,23,0.85) 0%, rgba(2,6,23,0.40) 50%, rgba(2,6,23,0.25) 100%)',
          }}
        />

        <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-12 flex justify-start">
          <div className="flex flex-col items-start text-left max-w-xl w-full">

            {/* Badge */}
            {heroBadge && (
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold bg-white/10 backdrop-blur-md border border-white/20 text-white mb-8">
                <span className="flex h-2 w-2 rounded-full bg-white animate-pulse" />
                <span>{heroBadge}</span>
              </div>
            )}

            {/* Title */}
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.15] mb-5">
              {heroTitle}
            </h1>

            {/* Subtitle */}
            <p className="text-base text-white/90 leading-relaxed mb-10">
              {heroSubtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start gap-4 w-full sm:w-auto">
              <a
                href="/contact"
                className="w-full sm:w-auto text-center font-bold text-white bg-blue-600 hover:bg-blue-700 px-8 py-3.5 rounded-lg shadow-lg hover:shadow-blue-500/30 transition-all duration-200 active:scale-95"
              >
                Get in Touch
              </a>
              <a
                href="/portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-white bg-white/15 hover:bg-white/25 border border-white/25 px-8 py-3.5 rounded-lg backdrop-blur-sm transition-all duration-200"
              >
                <Play className="h-4 w-4 fill-white" />
                View Our Work
              </a>
            </div>

            {/* Featured In */}
            <div className="mt-6 sm:mt-14 flex flex-col items-start gap-4">
              <p className="text-[11px] font-bold text-white/60 uppercase tracking-widest">Featured In:</p>
              <div className="flex flex-wrap items-center justify-start gap-x-6 gap-y-3 opacity-90">
                {['Forbes', 'Business Insider', 'Yahoo! Finance', 'Mashable', 'TechCrunch'].map((pub) => (
                  <span key={pub} className="text-sm font-bold text-white tracking-wide cursor-default">{pub}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="bg-white border-t border-b border-gray-100 py-8 sm:py-14 flex flex-col gap-8 overflow-hidden">
        <div className="relative flex overflow-hidden py-1">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          <div className="flex gap-5 whitespace-nowrap animate-marquee-right">
            {[...logosRow1, ...logosRow1, ...logosRow1].map((logo, idx) => {
              const LogoIcon = logo.icon;
              return (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 border border-gray-100 hover:border-blue-200 hover:bg-blue-50/40 px-6 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer min-w-[200px]">
                  <div className={`p-1.5 rounded-lg bg-white shadow-sm ${logo.color}`}><LogoIcon className="h-4 w-4" /></div>
                  <span className="font-semibold text-sm text-gray-700 whitespace-nowrap">{logo.name}</span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="relative flex overflow-hidden py-1">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
          <div className="flex gap-5 whitespace-nowrap animate-marquee-left">
            {[...logosRow2, ...logosRow2, ...logosRow2].map((logo, idx) => {
              const LogoIcon = logo.icon;
              return (
                <div key={idx} className="flex items-center gap-3 bg-gray-50 border border-gray-100 hover:border-blue-200 hover:bg-blue-50/40 px-6 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer min-w-[200px]">
                  <div className={`p-1.5 rounded-lg bg-white shadow-sm ${logo.color}`}><LogoIcon className="h-4 w-4" /></div>
                  <span className="font-semibold text-sm text-gray-700 whitespace-nowrap">{logo.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
