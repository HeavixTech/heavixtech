import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const AnimatedLogo = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const logoRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setIsExpanded(false);
  }, [location.pathname]);

  const showFull = isHovered || isExpanded;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (logoRef.current && !logoRef.current.contains(event.target)) {
        setIsExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleClick = (e) => {
    if (!showFull) {
      e.preventDefault();
      setIsExpanded(true);
    }
  };

  const letters = [
    { char: 'H', delay: 0 },
    { char: 'e', delay: 35 },
    { char: 'a', delay: 65 },
    { char: 'v', delay: 95 },
    { char: 'i', delay: 125 },
    { char: 'x', delay: 155 },
    { char: 'T', delay: 190 },
    { char: 'e', delay: 225 },
    { char: 'c', delay: 255 },
    { char: 'h', delay: 285 },
  ];

  const compactLetters = ['H', 'T'];

  return (
    /* Fixed slot — never grows, so nav items stay put */
    <div className="relative w-11 h-11 flex-shrink-0">
      <Link
        ref={logoRef}
        to="/"
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="HeavixTech Home"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-50 focus:outline-none select-none"
      >
        <div
          className={`relative flex items-center h-9 overflow-hidden whitespace-nowrap rounded-lg border border-gray-200 bg-white transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
            showFull
              ? 'px-3 shadow-md'
              : 'w-11 justify-center animate-logo-subtle-pulse'
          }`}
        >
          {/* Compact HT */}
          <div
            className={`flex items-center justify-center gap-px transition-all duration-[400ms] ${
              showFull
                ? 'absolute inset-0 opacity-0 scale-90 blur-[2px] pointer-events-none'
                : 'opacity-100 scale-100'
            }`}
          >
            {compactLetters.map((char, i) => (
              <span
                key={`compact-${char}-${i}`}
                className="font-black text-base text-gray-900 tracking-tight animate-logo-letter-bounce"
                style={{ animationDelay: `${i * 150}ms` }}
              >
                {char}
              </span>
            ))}
          </div>

          {/* Full name — overlays to the right, outside layout flow */}
          <div
            className={`flex items-center transition-all duration-[400ms] ${
              showFull
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-95 pointer-events-none absolute left-3'
            }`}
          >
            {letters.map(({ char, delay }, i) => (
              <span
                key={`full-${char}-${i}`}
                className={`inline-block font-extrabold text-[17px] tracking-tight text-gray-900 ${
                  showFull ? 'animate-logo-letter-in' : ''
                }`}
                style={{
                  animationDelay: showFull ? `${delay}ms` : '0ms',
                  opacity: showFull ? undefined : 0,
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default AnimatedLogo;
