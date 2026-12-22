import { clearAdminSession, getAdminSession } from '../config/adminSession';
import React, { useEffect, useState } from 'react';
import { Outlet, NavLink, Link, useLocation, Navigate, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Mail,
  Settings,
  Home,
  Menu,
  X,
  LogOut,
  User,
  ChevronRight,
  Briefcase,
} from 'lucide-react';

const AdminLayout = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const session = getAdminSession();
  const email = session?.email ?? '';

  useEffect(() => {
    if (!session) return undefined;
    const timeout = setTimeout(() => {
      if (getAdminSession()) return;
      clearAdminSession();
      navigate('/admin/login', { replace: true });
    }, Math.max(0, session.expiresAt - Date.now()) + 1);
    return () => clearTimeout(timeout);
  }, [navigate, session]);

  if (location.pathname === '/admin/login') {
    return <Outlet />;
  }

  if (!session) {
    return <Navigate to="/admin/login" replace />;
  }

  const handleLogout = (e) => {
    e.preventDefault();
    clearAdminSession();
    navigate('/admin/login', { replace: true });
  };

  const navigation = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard, end: true },
    { name: 'Portfolio', href: '/admin/portfolio', icon: FolderKanban, end: false },
    { name: 'Enquiries', href: '/admin/enquiries', icon: Mail, end: false },
    { name: 'Open Jobs', href: '/admin/careers', icon: Briefcase, end: false },
    { name: 'Applications', href: '/admin/applications', icon: User, end: false },
    { name: 'Settings', href: '/admin/settings', icon: Settings, end: false },
  ];

  const SidebarContent = ({ onLinkClick }) => (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Logo */}
      <div className="flex items-center h-16 px-6 border-b border-gray-100">
        <Link to="/" className="flex items-center gap-2 group" onClick={onLinkClick}>
          <span className="font-extrabold text-xl tracking-tight text-gray-900">
            Heavix<span className="text-blue-600">Tech</span>
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 border border-gray-200 rounded px-1.5 py-0.5 ml-1">
            Admin
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 mb-3">Menu</p>
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.end}
              onClick={onLinkClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'text-blue-700 bg-blue-50 shadow-sm'
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className={`flex items-center justify-center h-8 w-8 rounded-lg transition-all duration-200 ${
                    isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200 group-hover:text-gray-700'
                  }`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{item.name}</span>
                  {isActive && <ChevronRight className="h-3.5 w-3.5 ml-auto text-blue-500" />}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer User Block */}
      <div className="p-3 border-t border-gray-100">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-default">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm">
            <User className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-gray-900 truncate">Administrator</p>
            <p className="text-[10px] text-gray-400 truncate">{email}</p>
          </div>
          <button className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer border-0 bg-transparent p-1 focus:outline-none" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="min-h-screen text-gray-900 flex font-sans"
      style={{
        backgroundImage: 'radial-gradient(rgba(0,0,0,0.055) 1.2px, transparent 1.2px)',
        backgroundSize: '24px 24px',
        backgroundColor: '#f8fafc',
      }}
    >
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:z-50 border-r border-gray-100 bg-white/80 backdrop-blur-md">
        <SidebarContent onLinkClick={undefined} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <div className="relative z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-gray-900/20 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-72 bg-white border-r border-gray-100 shadow-xl">
            <div className="absolute top-4 right-4">
              <button
                type="button"
                className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors"
                onClick={() => setMobileSidebarOpen(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="w-full flex flex-col">
              <SidebarContent onLinkClick={() => setMobileSidebarOpen(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="lg:pl-64 flex flex-col flex-1 min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-6 border-b border-gray-100 bg-white/80 backdrop-blur-md">
          {/* Mobile hamburger */}
          <button
            type="button"
            className="p-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-700 transition-colors lg:hidden"
            onClick={() => setMobileSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Breadcrumb */}
          <div className="hidden sm:flex items-center gap-1.5 text-sm text-gray-400">
            <span className="font-semibold text-gray-900">Admin</span>
            {location.pathname.split('/').filter(Boolean).slice(1).map((seg, i, arr) => (
              <React.Fragment key={seg}>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className={i === arr.length - 1 ? 'font-semibold text-blue-600 capitalize' : 'capitalize'}>
                  {seg}
                </span>
              </React.Fragment>
            ))}
            {location.pathname === '/admin' && (
              <>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="font-semibold text-blue-600">Dashboard</span>
              </>
            )}
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg border border-gray-200 text-gray-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200"
            >
              <Home className="h-3.5 w-3.5" />
              View Site
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-grow p-6 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
