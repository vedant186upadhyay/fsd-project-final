import { BookOpen, Bell, User, Briefcase, LayoutDashboard, LogOut } from 'lucide-react';
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../store';
import { cn } from '../utils';

export function Navigation() {
  const { role, setRole, notifications } = useStore();

  const unreadCount = notifications.filter(n => !n.read).length;

  if (!role) return null;

  return (
    <aside className="w-20 md:w-64 flex flex-col items-center md:items-stretch py-8 bg-white border-1.5 border-slate-200 rounded-[32px] gap-8 transition-all shrink-0">
      <div className="flex items-center justify-center gap-3 px-4">
        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shrink-0">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg text-slate-800 tracking-tight hidden md:block">SmartIntern</span>
      </div>

      <nav className="flex-1 px-4 flex flex-col gap-2 w-full items-center md:items-stretch">
        {role === 'student' && (
          <>
            <NavItem to="/" icon={<LayoutDashboard size={24} />} label="Dashboard" end />
            <NavItem to="/internships" icon={<Briefcase size={24} />} label="Internships" />
            <NavItem to="/applications" icon={<BookOpen size={24} />} label="Applications" />
            <NavItem to="/profile" icon={<User size={24} />} label="Profile" />
          </>
        )}
        
        {role === 'admin' && (
          <>
            <NavItem to="/" icon={<LayoutDashboard size={24} />} label="Admin Dash" end />
            <NavItem to="/manage-internships" icon={<Briefcase size={24} />} label="Listings" />
          </>
        )}
      </nav>

      <div className="px-4 flex flex-col gap-2 w-full items-center md:items-stretch mt-auto">
        {role === 'student' && (
          <NavLink to="/notifications" className={({ isActive }) => cn(
            "flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl font-semibold transition-all relative w-12 h-12 md:w-auto md:h-auto",
            isActive ? "bg-slate-100 text-indigo-600" : "text-slate-400 hover:text-indigo-600 hover:bg-slate-50"
          )}>
            <Bell size={24} />
            <span className="hidden md:block">Notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 md:right-4 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {unreadCount}
              </span>
            )}
          </NavLink>
        )}
        <button 
          onClick={() => setRole(null)} 
          className="flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl font-semibold text-slate-400 hover:text-red-600 hover:bg-slate-50 transition-all text-left w-12 h-12 md:w-auto md:h-auto"
        >
          <LogOut size={24} />
          <span className="hidden md:block">Logout</span>
        </button>
      </div>
    </aside>
  );
}

function NavItem({ to, icon, label, end = false }: { to: string, icon: React.ReactNode, label: string, end?: boolean }) {
  return (
    <NavLink 
      to={to} 
      end={end}
      className={({ isActive }) => cn(
        "flex items-center justify-center md:justify-start gap-4 p-3 rounded-xl font-semibold transition-all w-12 h-12 md:w-auto md:h-auto",
        isActive ? "bg-slate-100 text-indigo-600" : "text-slate-400 hover:text-indigo-600 hover:bg-slate-50"
      )}
    >
      {icon}
      <span className="hidden md:block">{label}</span>
    </NavLink>
  );
}

