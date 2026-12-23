import { COMPANY_INSTAGRAM } from '../config/pageSeo';
import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link } from 'react-router-dom';
import Navbar from '../component/Navbar';

const RIPPLE_RING_COUNT = 3;
const MOBILE_RIPPLE_QUERY = '(max-width: 1023px), (hover: none), (pointer: coarse)';

const ClientLayout = () => {
    const targetCoords = useRef({ x: 0, y: 0 });
    const [coords, setCoords] = useState({ x: 0, y: 0 });
    const [visible, setVisible] = useState(false);
    const [rippleEnabled, setRippleEnabled] = useState(
        () => typeof window !== 'undefined' && !window.matchMedia(MOBILE_RIPPLE_QUERY).matches
    );

    useEffect(() => {
        const mediaQuery = window.matchMedia(MOBILE_RIPPLE_QUERY);
        const updateRippleEnabled = () => setRippleEnabled(!mediaQuery.matches);

        updateRippleEnabled();
        mediaQuery.addEventListener('change', updateRippleEnabled);

        return () => mediaQuery.removeEventListener('change', updateRippleEnabled);
    }, []);

    useEffect(() => {
        if (!rippleEnabled) {
            setVisible(false);
            return undefined;
        }

        const handleMouseMove = (e) => {
            targetCoords.current = { x: e.clientX, y: e.clientY };
        };
        const handleMouseEnter = () => setVisible(true);
        const handleMouseLeave = () => setVisible(false);

        window.addEventListener('mousemove', handleMouseMove);
        document.body.addEventListener('mouseenter', handleMouseEnter);
        document.body.addEventListener('mouseleave', handleMouseLeave);

        let rafId;
        const smoothFollow = () => {
            setCoords((prev) => {
                const { x: tx, y: ty } = targetCoords.current;
                const dx = tx - prev.x;
                const dy = ty - prev.y;

                if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
                    return { x: tx, y: ty };
                }

                return {
                    x: prev.x + dx * 0.14,
                    y: prev.y + dy * 0.14,
                };
            });
            rafId = requestAnimationFrame(smoothFollow);
        };
        rafId = requestAnimationFrame(smoothFollow);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('mousemove', handleMouseMove);
            document.body.removeEventListener('mouseenter', handleMouseEnter);
            document.body.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [rippleEnabled]);

    return (
        <div className="relative min-h-screen bg-slate-50/50 text-gray-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900">
            {/* Global dotted background with cursor ripple */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {/* Base light dots */}
                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.08) 1.2px, transparent 1.2px)',
                        backgroundSize: '24px 24px',
                    }}
                />

                {/* Expanding ripple rings */}
                {rippleEnabled && visible && Array.from({ length: RIPPLE_RING_COUNT }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full pointer-events-none animate-cursor-ripple-ring"
                        style={{
                            left: coords.x,
                            top: coords.y,
                            width: 260,
                            height: 260,
                            animationDelay: `${i * 0.85}s`,
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            background: 'radial-gradient(circle, rgba(0, 0, 0, 0.04) 0%, transparent 65%)',
                        }}
                    />
                ))}

                {/* Outer breathing ripple */}
                {rippleEnabled && (
                <div
                    className="absolute inset-0 transition-opacity duration-300 animate-cursor-ripple-breath"
                    style={{
                        opacity: visible ? 1 : 0,
                        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.22) 1.8px, transparent 1.8px)',
                        backgroundSize: '24px 24px',
                        maskImage: `radial-gradient(220px circle at ${coords.x}px ${coords.y}px, black 0%, transparent 100%)`,
                        WebkitMaskImage: `radial-gradient(220px circle at ${coords.x}px ${coords.y}px, black 0%, transparent 100%)`,
                    }}
                />
                )}

                {/* Highlighted cursor-following dot ripple */}
                {rippleEnabled && (
                <div
                    className="absolute inset-0 transition-opacity duration-300 animate-cursor-dot-pulse"
                    style={{
                        opacity: visible ? 1 : 0,
                        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.38) 2px, transparent 2px)',
                        backgroundSize: '24px 24px',
                        maskImage: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, black 15%, transparent 100%)`,
                        WebkitMaskImage: `radial-gradient(130px circle at ${coords.x}px ${coords.y}px, black 15%, transparent 100%)`,
                    }}
                />
                )}
            </div>

            {/* Sticky Header Navigation */}
            <Navbar />

            {/* Main Page Area */}
            <main className="flex-grow relative z-10">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-transparent border-t border-gray-150 py-16 px-6 lg:px-8 relative z-10">
                <div className="max-w-7xl mx-auto">
                    {/* Main Footer Links */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">

                        {/* Services */}
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Services</h4>
                            <ul className="space-y-2.5 text-[14px] font-medium text-gray-600">
                                <li><Link to="/services" className="hover:text-blue-600 transition-colors">Software Development</Link></li>
                                <li><Link to="/services" className="hover:text-blue-600 transition-colors">Web Development</Link></li>
                                <li><Link to="/services" className="hover:text-blue-600 transition-colors">Mobile Development</Link></li>
                                <li><Link to="/services" className="hover:text-blue-600 transition-colors">AI &amp; Automation</Link></li>
                                <li><Link to="/services" className="hover:text-blue-600 transition-colors">Cloud &amp; DevOps</Link></li>
                            </ul>
                        </div>

                        {/* Industries */}
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Industries</h4>
                            <ul className="space-y-2.5 text-[14px] font-medium text-gray-600">
                                <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">Healthcare</Link></li>
                                <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">FinTech</Link></li>
                                <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">E-Commerce</Link></li>
                                <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">Logistics</Link></li>
                                <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">Startups</Link></li>
                            </ul>
                        </div>

                        {/* Careers & Culture */}
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Join HeavixTech</h4>
                            <ul className="space-y-2.5 text-[14px] font-medium text-gray-600">
                                <li><Link to="/careers" className="hover:text-blue-600 transition-colors">Careers</Link></li>
                                <li><Link to="/careers" className="hover:text-blue-600 transition-colors">Internships</Link></li>
                                <li><Link to="/about" className="hover:text-blue-600 transition-colors">Life at HeavixTech</Link></li>
                                <li><Link to="/about" className="hover:text-blue-600 transition-colors">Our Culture</Link></li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Company</h4>
                            <ul className="space-y-2.5 text-[14px] font-medium text-gray-600">
                                <li><Link to="/about" className="hover:text-blue-600 transition-colors">About Us</Link></li>
                                <li><Link to="/portfolio" className="hover:text-blue-600 transition-colors">Portfolio</Link></li>
                                <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Blog</Link></li>
                                <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Contact</Link></li>
                                <li><a href="mailto:support@heavixtech.com" className="hover:text-blue-600 transition-colors">Support Email</a></li>
                                <li><a href="https://www.linkedin.com/company/heavixtech/" className="hover:text-blue-600 transition-colors">LinkedIn</a></li>
                                <li><a href="https://www.facebook.com/profile.php?id=61577881905879" className="hover:text-blue-600 transition-colors">Facebook</a></li>
                                <li><a href={COMPANY_INSTAGRAM} className="hover:text-blue-600 transition-colors">Instagram</a></li>
                            </ul>
                        </div>

                    </div>

                    {/* Bottom Branding / Social Proof */}
                    <div className="border-t border-gray-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2">
                            <span className="font-extrabold text-lg tracking-tight text-gray-900">
                                Heavix<span className="text-blue-600">Tech</span>
                            </span>
                            <span className="text-xs text-gray-400">| Premium Enterprise Systems</span>
                        </div>

                        <p className="text-xs text-gray-400 sm:order-first">
                            &copy; {new Date().getFullYear()} HeavixTech, Inc. All rights reserved.
                        </p>

                        <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
                            <Link to="/contact" className="hover:text-gray-900 transition-colors">Privacy Policy</Link>
                            <Link to="/contact" className="hover:text-gray-900 transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default ClientLayout;
