import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function DashboardIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function AnalysisIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M5 19V9" />
      <path d="M12 19V5" />
      <path d="M19 19v-7" />
    </svg>
  );
}

function ReportsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M7 3h10a2 2 0 0 1 2 2v14l-4-2-4 2-4-2-4 2V5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <circle cx="12" cy="12" r="3" />
      <path d="M19 12a7 7 0 0 0-.1-1.1l1.8-1.4-2-3.5-2.2 0.8a7.1 7.1 0 0 0-1.9-1.1L14 2h-4l-0.6 2.7a7.1 7.1 0 0 0-1.9 1.1L5.3 5.1l-2 3.5 1.8 1.4A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.1l-1.8 1.4 2 3.5 2.2-0.8a7.1 7.1 0 0 0 1.9 1.1L10 22h4l0.6-2.7a7.1 7.1 0 0 0 1.9-1.1l2.2 0.8 2-3.5-1.8-1.4c0.1-0.4 0.1-0.7 0.1-1.1Z" />
    </svg>
  );
}

export default function Sidebar() {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', path: '/executive', icon: <DashboardIcon /> },
    { label: 'Analysis', path: '/analysis', icon: <AnalysisIcon /> },
    { label: 'Reports', path: '/reports', icon: <ReportsIcon /> },
    { label: 'Settings', path: '/settings', icon: <SettingsIcon /> },
  ];

  return (
    <aside className="sticky top-0 flex h-screen w-[280px] shrink-0 flex-col border-r border-[#c6c6cd] bg-[#f8f9ff] px-4 py-6">
      <Link to="/" className="flex items-center gap-3 px-3 pt-2 group transition-opacity hover:opacity-90">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 transition-transform group-hover:scale-105">
          <div className="h-5 w-4 rounded-sm border border-white/80" />
        </div>
        <div>
          <div className="text-[16px] font-semibold text-[#0b1c30] group-hover:text-primary transition-colors">SENTIN-AI</div>
          <div className="text-[12px] text-[#45464d]">The Trusted Intelligence Engine</div>
        </div>
      </Link>

      <nav className="mt-8 space-y-1.5 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname.includes(item.path);
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[16px] transition-colors ${
                isActive ? 'bg-[#e5eeff] font-semibold text-black' : 'text-[#45464d] hover:bg-slate-100'
              }`}
            >
              <div className={`shrink-0 ${isActive ? 'text-slate-950' : 'text-[#45464d]'}`}>{item.icon}</div>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-t-xl border-t border-[#c6c6cd] px-3 pt-6">
        <div className="flex items-center gap-3 rounded-2xl bg-white/70 px-3 py-3 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">JD</div>
          <div>
            <div className="text-[15px] font-semibold text-[#0b1c30]">John Doe</div>
            <div className="text-[11px] text-[#45464d]">Senior Analyst</div>
          </div>
        </div>
      </div>
    </aside>
  );
}