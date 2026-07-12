import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown, 
  Menu, 
  X, 
  Code, 
  Building2, 
  Layers, 
  Laptop, 
  Globe, 
  Cpu, 
  Smartphone, 
  SmartphoneNfc, 
  Apple, 
  Brain, 
  Sparkles, 
  MessageSquare, 
  Activity,
  Cloud, 
  Infinity, 
  GitBranch, 
  Settings, 
  Palette, 
  Search, 
  Layout,
  Heart,
  DollarSign,
  ShoppingCart,
  GraduationCap,
  Truck,
  Factory,
  Home,
  Compass,
  Shield,
  Rocket,
  Briefcase,
  BookOpen,
  Award,
  Smile,
  Users,
  Gift,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'what-we-do', 'industries', 'technologies', 'join-us'
  const [dropdownClosing, setDropdownClosing] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMobileDropdown, setActiveMobileDropdown] = useState(null); // 'what-we-do', etc.

  const navRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const location = useLocation();

  const closeDropdown = useCallback(() => {
    if (!activeDropdown) return;
    setDropdownClosing(true);
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setDropdownClosing(false);
    }, 280);
  }, [activeDropdown]);

  const openDropdown = useCallback((name) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setDropdownClosing(false);
    setActiveDropdown(name);
  }, []);

  // Close menus on client-side route change
  useEffect(() => {
    setActiveDropdown(null);
    setDropdownClosing(false);
    setMobileMenuOpen(false);
    setActiveMobileDropdown(null);
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
  }, [location.pathname]);

  // Scroll handler for bottom border & shadow
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeDropdown();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [closeDropdown]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  // Esc key to close dropdowns
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeDropdown();
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleDropdown = (name) => {
    if (activeDropdown === name) {
      closeDropdown();
    } else {
      openDropdown(name);
    }
  };

  const toggleMobileDropdown = (name) => {
    if (activeMobileDropdown === name) {
      setActiveMobileDropdown(null);
    } else {
      setActiveMobileDropdown(name);
    }
  };

  return (
    <div ref={navRef} className="w-full">
      {/* Primary Sticky Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 font-sans transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-gray-100/80 shadow-sm shadow-gray-200/40 py-2'
            : 'bg-white/95 backdrop-blur-sm border-b border-transparent py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Section */}
          <div className="flex items-center">
            <AnimatedLogo />
          </div>

          {/* Desktop Center Navigation */}
          <nav className="hidden lg:flex items-center gap-x-1">
            <Link 
              to="/" 
              className="nav-link-underline text-[14px] font-medium text-gray-600 hover:text-gray-900 px-3 py-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px"
            >
              Home
            </Link>

            {/* Dropdown 1: What We Do */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('what-we-do')}
                aria-expanded={activeDropdown === 'what-we-do'}
                className={`nav-dropdown-trigger text-[14px] font-medium flex items-center gap-1.5 px-3 py-2 rounded-lg focus:outline-none cursor-pointer ${
                  activeDropdown === 'what-we-do' 
                    ? 'nav-dropdown-trigger-active text-blue-600 bg-blue-50/80' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50/60'
                }`}
              >
                What We Do
                <ChevronDown className={`h-4 w-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeDropdown === 'what-we-do' ? 'rotate-180 text-blue-600 scale-110' : 'text-gray-400'}`} />
              </button>
            </div>

            {/* Dropdown 3: Technologies */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown('technologies')}
                aria-expanded={activeDropdown === 'technologies'}
                className={`nav-dropdown-trigger text-[14px] font-medium flex items-center gap-1.5 px-3 py-2 rounded-lg focus:outline-none cursor-pointer ${
                  activeDropdown === 'technologies' 
                    ? 'nav-dropdown-trigger-active text-blue-600 bg-blue-50/80' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50/60'
                }`}
              >
                Technologies
                <ChevronDown className={`h-4 w-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeDropdown === 'technologies' ? 'rotate-180 text-blue-600 scale-110' : 'text-gray-400'}`} />
              </button>
            </div>
            
            <Link 
              to="/about" 
              className="nav-link-underline text-[14px] font-medium text-gray-600 hover:text-gray-900 px-3 py-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px"
            >
              About Us
            </Link>

            <Link 
              to="/careers" 
              className="nav-link-underline text-[14px] font-medium text-gray-600 hover:text-gray-900 px-3 py-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px"
            >
              Careers
            </Link>
             <Link 
              to="/portfolio" 
              className="nav-link-underline text-[14px] font-medium text-gray-600 hover:text-gray-900 px-3 py-2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-px"
            >
              
            </Link>
          </nav>

          {/* Desktop Right Section CTA */}
          <div className="hidden lg:flex items-center">
            <Link 
              to="/contact" 
              className="nav-cta-btn text-[14px] font-semibold text-white bg-teal-600 hover:bg-teal-700 px-5 py-2.5 rounded-lg shadow-sm shadow-teal-600/20 whitespace-nowrap"
            >
              Let&apos;s Talk Business
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="p-2 -mr-2 text-gray-600 hover:text-gray-900 focus:outline-none cursor-pointer relative h-9 w-9 flex items-center justify-center"
            >
              {/* Animated hamburger → X crossfade */}
              <span className={`absolute transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-90'}`}>
                <X className="h-5 w-5" />
              </span>
              <span className={`absolute transition-all duration-300 ${mobileMenuOpen ? 'opacity-0 rotate-90' : 'opacity-100 rotate-0'}`}>
                <Menu className="h-5 w-5" />
              </span>
            </button>
          </div>
        </div>

        {/* -------------------- MEGA MENU: WHAT WE DO -------------------- */}
        {activeDropdown === 'what-we-do' && (
          <div className={`nav-mega-panel absolute top-full left-0 right-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xl shadow-gray-200/30 ${dropdownClosing ? 'nav-mega-panel-out' : 'nav-mega-panel-in'}`}>
            <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-3 gap-y-10 gap-x-8">
              
              {/* Col 1: Software & Web Development */}
              <div className="nav-mega-col nav-stagger-item space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Software Development</h4>
                  <ul className="space-y-4">
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Code className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Custom Software Development</p>
                          <p className="text-xs text-gray-500 mt-0.5">Bespoke workflows built around your operations.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Building2 className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Enterprise Software</p>
                          <p className="text-xs text-gray-500 mt-0.5">Scalable digital products for large scale operations.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Layers className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">SaaS Development</p>
                          <p className="text-xs text-gray-500 mt-0.5">Secure and multi-tenant subscription products.</p>
                        </div>
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Web Development</h4>
                  <ul className="space-y-4">
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Laptop className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">React Development</p>
                          <p className="text-xs text-gray-500 mt-0.5">Dynamic interfaces built with performance in mind.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Globe className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Next.js Development</p>
                          <p className="text-xs text-gray-500 mt-0.5">SEO optimized, server-rendered React applications.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Cpu className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Full Stack Development</p>
                          <p className="text-xs text-gray-500 mt-0.5">Complete systems built from frontend to backend.</p>
                        </div>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Col 2: Mobile & AI Automation */}
              <div className="nav-mega-col nav-stagger-item space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Mobile Development</h4>
                  <ul className="space-y-4">
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Smartphone className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Android Apps</p>
                          <p className="text-xs text-gray-500 mt-0.5">Native Google Ecosystem solutions and layouts.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Apple className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">iOS Apps</p>
                          <p className="text-xs text-gray-500 mt-0.5">Swift, elegant layouts matching Apple Guidelines.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <SmartphoneNfc className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Cross-Platform Apps</p>
                          <p className="text-xs text-gray-500 mt-0.5">Flutter & React Native build once run everywhere.</p>
                        </div>
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">AI & Automation</h4>
                  <ul className="space-y-4">
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Brain className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">AI Solutions</p>
                          <p className="text-xs text-gray-500 mt-0.5">Tailored workflow automations with AI models.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Sparkles className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Generative AI</p>
                          <p className="text-xs text-gray-500 mt-0.5">Leverage LLMs to generate high-fidelity media/text.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <MessageSquare className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">AI Chatbots</p>
                          <p className="text-xs text-gray-500 mt-0.5">Intelligent agents to scale your customer success.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Activity className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Machine Learning</p>
                          <p className="text-xs text-gray-500 mt-0.5">Predictive scoring and deep classification systems.</p>
                        </div>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Col 3: Cloud & DevOps & UI/UX */}
              <div className="nav-mega-col nav-stagger-item space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Cloud & DevOps</h4>
                  <ul className="space-y-4">
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Cloud className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Cloud Engineering</p>
                          <p className="text-xs text-gray-500 mt-0.5">Architect secure, robust, and highly available clouds.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Infinity className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">DevOps Services</p>
                          <p className="text-xs text-gray-500 mt-0.5">Speed up code deployments and monitoring metrics.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <GitBranch className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">CI/CD</p>
                          <p className="text-xs text-gray-500 mt-0.5">Fully automated compilation, testing and build cycles.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Settings className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Kubernetes</p>
                          <p className="text-xs text-gray-500 mt-0.5">Microservice orchestrations with auto-scaling models.</p>
                        </div>
                      </span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">UI/UX</h4>
                  <ul className="space-y-4">
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Palette className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">Product Design</p>
                          <p className="text-xs text-gray-500 mt-0.5">From wireframe prototypes to complete interfaces.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Search className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">UX Research</p>
                          <p className="text-xs text-gray-500 mt-0.5">User journey audits, testing, and interface improvements.</p>
                        </div>
                      </span>
                    </li>
                    <li>
                      <span className="nav-dropdown-item flex items-start gap-3 group cursor-pointer">
                        <Layout className="nav-dropdown-icon h-4 w-4 text-gray-400 mt-1 group-hover:text-blue-600" />
                        <div>
                          <p className="text-[14px] font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">UI Design</p>
                          <p className="text-xs text-gray-500 mt-0.5">Premium, pixel perfect typography and visual hierarchies.</p>
                        </div>
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}


        {/* -------------------- MEGA MENU: TECHNOLOGIES -------------------- */}
        {activeDropdown === 'technologies' && (
          <div className={`nav-mega-panel absolute top-full left-0 right-0 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-xl shadow-gray-200/30 ${dropdownClosing ? 'nav-mega-panel-out' : 'nav-mega-panel-in'}`}>
            <div className="max-w-7xl mx-auto px-8 py-10 grid grid-cols-7 gap-6">
              
              {/* Frontend */}
              <div className="nav-mega-col nav-stagger-item">
                <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">Frontend</h5>
                <ul className="space-y-2.5 text-[13px] font-medium text-gray-600">
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">React</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Next.js</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Vue</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Angular</span></li>
                </ul>
              </div>

              {/* Backend */}
              <div className="nav-mega-col nav-stagger-item">
                <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">Backend</h5>
                <ul className="space-y-2.5 text-[13px] font-medium text-gray-600">
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Node.js</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Express</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">NestJS</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Python</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Django</span></li>
                </ul>
              </div>

              {/* Mobile */}
              <div className="nav-mega-col nav-stagger-item">
                <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">Mobile</h5>
                <ul className="space-y-2.5 text-[13px] font-medium text-gray-600">
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Flutter</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">React Native</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Swift</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Kotlin</span></li>
                </ul>
              </div>

              {/* Cloud */}
              <div className="nav-mega-col nav-stagger-item">
                <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">Cloud</h5>
                <ul className="space-y-2.5 text-[13px] font-medium text-gray-600">
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">AWS</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Azure</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Google Cloud</span></li>
                </ul>
              </div>

              {/* Database */}
              <div className="nav-mega-col nav-stagger-item">
                <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">Database</h5>
                <ul className="space-y-2.5 text-[13px] font-medium text-gray-600">
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">MongoDB</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">PostgreSQL</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">MySQL</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Redis</span></li>
                </ul>
              </div>

              {/* DevOps */}
              <div className="nav-mega-col nav-stagger-item">
                <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">DevOps</h5>
                <ul className="space-y-2.5 text-[13px] font-medium text-gray-600">
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Docker</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Kubernetes</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Terraform</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">GitHub Actions</span></li>
                </ul>
              </div>

              {/* AI */}
              <div className="nav-mega-col nav-stagger-item">
                <h5 className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">AI</h5>
                <ul className="space-y-2.5 text-[13px] font-medium text-gray-600">
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">OpenAI</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">LangChain</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Llama</span></li>
                  <li><span className="nav-tech-item hover:text-blue-600 cursor-pointer">Hugging Face</span></li>
                </ul>
              </div>

            </div>
          </div>
        )}

      </header>

      {/* Dropdown backdrop overlay */}
      {activeDropdown && (
        <div
          className="nav-backdrop fixed left-0 right-0 bottom-0 z-40 bg-gray-900/[0.04] backdrop-blur-[2px] transition-opacity duration-300"
          style={{ top: scrolled ? '41px' : '49px' }}
          onClick={closeDropdown}
          aria-hidden="true"
        />
      )}

      {/* -------------------- MOBILE DRAWER — smooth max-height transition -------------------- */}
      <div
        className={`lg:hidden fixed left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-100 flex flex-col overflow-y-auto transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
        style={{ top: scrolled ? '41px' : '49px', maxHeight: 'calc(100vh - 49px)' }}
      >
          <div className="flex-1 px-6 py-8 space-y-6">
            <nav className="space-y-4">
              
              {/* Home */}
              <Link 
                to="/" 
                onClick={() => setMobileMenuOpen(false)}
                className={`nav-mobile-item block text-lg font-semibold text-gray-800 hover:text-blue-600 py-1 transition-colors duration-300 ${mobileMenuOpen ? '' : 'opacity-0'}`}
              >
                Home
              </Link>

              {/* Accordion 1: What We Do */}
              <div className="nav-mobile-item border-b border-gray-100 pb-3">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown('what-we-do')}
                  className="w-full flex items-center justify-between text-lg font-semibold text-gray-800 focus:outline-none py-1 cursor-pointer transition-colors duration-300 hover:text-blue-600"
                >
                  <span>What We Do</span>
                  <ChevronDown className={`h-5 w-5 text-gray-500 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeMobileDropdown === 'what-we-do' ? 'rotate-180 text-blue-600 scale-110' : ''}`} />
                </button>
                <div className={`nav-mobile-accordion ${activeMobileDropdown === 'what-we-do' ? 'nav-mobile-accordion-open' : ''}`}>
                  <div className="nav-mobile-accordion-inner">
                  <div className="mt-4 pl-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h6 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Software Development</h6>
                      <ul className="space-y-2 text-[13px] text-gray-600 font-medium">
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Custom Software Development</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Enterprise Software</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">SaaS Development</span></li>
                      </ul>
                    </div>
                    <div>
                      <h6 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Web Development</h6>
                      <ul className="space-y-2 text-[13px] text-gray-600 font-medium">
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">React Development</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Next.js Development</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Full Stack Development</span></li>
                      </ul>
                    </div>
                    <div>
                      <h6 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">Mobile Development</h6>
                      <ul className="space-y-2 text-[13px] text-gray-600 font-medium">
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Android Apps</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">iOS Apps</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Cross-Platform Apps</span></li>
                      </ul>
                    </div>
                    <div>
                      <h6 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">AI & Automation</h6>
                      <ul className="space-y-2 text-[13px] text-gray-600 font-medium">
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">AI Solutions</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Generative AI</span></li>
                        <li><span className="block py-1 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">AI Chatbots</span></li>
                      </ul>
                    </div>
                  </div>
                  </div>
                </div>
              </div>

              {/* Accordion 3: Technologies */}
              <div className="nav-mobile-item border-b border-gray-100 pb-3">
                <button
                  type="button"
                  onClick={() => toggleMobileDropdown('technologies')}
                  className="w-full flex items-center justify-between text-lg font-semibold text-gray-800 focus:outline-none py-1 cursor-pointer transition-colors duration-300 hover:text-blue-600"
                >
                  <span>Technologies</span>
                  <ChevronDown className={`h-5 w-5 text-gray-500 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeMobileDropdown === 'technologies' ? 'rotate-180 text-blue-600 scale-110' : ''}`} />
                </button>
                <div className={`nav-mobile-accordion ${activeMobileDropdown === 'technologies' ? 'nav-mobile-accordion-open' : ''}`}>
                  <div className="nav-mobile-accordion-inner">
                  <div className="mt-4 pl-4 grid grid-cols-2 gap-4 text-[13px] text-gray-600 font-medium">
                    <div>
                      <h6 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Frontend</h6>
                      <span className="block py-0.5 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">React</span>
                      <span className="block py-0.5 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Next.js</span>
                    </div>
                    <div>
                      <h6 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Backend</h6>
                      <span className="block py-0.5 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Node.js</span>
                      <span className="block py-0.5 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">NestJS</span>
                    </div>
                    <div>
                      <h6 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1.5">Cloud</h6>
                      <span className="block py-0.5 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">AWS</span>
                      <span className="block py-0.5 hover:text-blue-600 cursor-pointer transition-all duration-300 hover:translate-x-1">Google Cloud</span>
                    </div>
                  </div>
                  </div>
                </div>
              </div>

              {/* About Us */}
              <Link 
                to="/about" 
                onClick={() => setMobileMenuOpen(false)}
                className="nav-mobile-item block text-lg font-semibold text-gray-800 hover:text-blue-600 py-1 transition-colors duration-300"
              >
                About Us
              </Link>

              {/* Careers */}
              <Link 
                to="/careers" 
                onClick={() => setMobileMenuOpen(false)}
                className="nav-mobile-item block text-lg font-semibold text-gray-800 hover:text-blue-600 py-1 transition-colors duration-300"
              >
                Careers
              </Link>
            </nav>
          </div>

          {/* CTA Bottom block for mobile */}
          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <Link 
              to="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="nav-cta-btn block w-full py-3 text-center text-[14px] font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm shadow-teal-600/20"
            >
              Let&apos;s Talk Business
            </Link>
          </div>
        </div>
      </div>
  );
};

export default Navbar;
