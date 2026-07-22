import React, { useState, useEffect, useRef } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { generatePDF } from '../../utils/exportPdf';

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.2-4.2" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[22px] w-[22px]">
      <path d="M15 17H5a2 2 0 0 1-2-2V14a4 4 0 0 1 4-4V8a4 4 0 1 1 8 0v2a4 4 0 0 1 4 4v1a2 2 0 0 1-2 2h-4Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[22px] w-[22px]">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function ExportIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M12 3v10" />
      <path d="m8 7 4-4 4 4" />
      <path d="M5 13v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

export default function TopNav() {
  const location = useLocation();
  const path = location.pathname;
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // 1. Establish Default State (Matches Analysis & Reports)
  let title = null;
  let placeholder = "Search reports, incident types, or IDs...";
  let showExport = false;
  let showAvatar = true;

  // 2. Dynamically Override based on current Route
  if (path.includes('/executive')) {
    placeholder = "Search intelligence database...";
    showExport = true;
    showAvatar = false;
  } else if (path.includes('/settings')) {
    title = "Settings";
    placeholder = "Search settings...";
    showExport = false;
    showAvatar = false;
  }

  return (
    <header className="flex h-[80px] shrink-0 items-center justify-between border-b border-[#c6c6cd] bg-[#f8f9ff] px-8">
      {/* LEFT SECTION: Optional Title & Search */}
      <div className="flex flex-1 items-center gap-6">
        {title && (
          <h1 className="text-[24px] font-semibold tracking-[-0.24px] text-black shrink-0">
            {title}
          </h1>
        )}
        <div className="relative flex max-w-[500px] w-full items-center">
          <div className="absolute left-4 text-[#6b7280]">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder={placeholder}
            className="w-full rounded-lg border border-[#c6c6cd] bg-[#eff4ff] py-2.5 pl-12 pr-4 text-[14px] text-slate-900 outline-none transition-colors placeholder:text-[#6b7280] focus:border-slate-400 focus:bg-white"
          />
        </div>
      </div>

      {/* RIGHT SECTION: Actions & Profile */}
      <div className="ml-6 flex items-center gap-5">
        <button className="relative text-slate-600 transition-colors hover:text-slate-900">
          <BellIcon />
          <span className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-rose-700" />
        </button>
        
        <button className="text-slate-600 transition-colors hover:text-slate-900">
          <HelpIcon />
        </button>

        {/* Vertical Divider */}
        <div className="mx-1 h-6 w-px bg-[#c6c6cd]"></div>

        {showExport && (
          <button 
            onClick={() => generatePDF('dashboard-main', 'Executive_Intelligence_Report.pdf')}
            className="flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90">
            <ExportIcon />
            Export PDF
          </button>
        )}

        {showAvatar && (
          <div className="relative" ref={dropdownRef}>
            {/* The Trigger */}
            <button 
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-[12px] font-semibold text-white transition-transform hover:scale-105"
            >
              JD
            </button>

            {/* The Dropdown Menu */}
            {isProfileOpen && (
              <div className="absolute right-0 mt-3 w-48 rounded-xl border border-[#c6c6cd] bg-white py-2 shadow-lg">
                <div className="border-b border-[#c6c6cd] px-4 pb-2 pt-1">
                  <div className="text-[14px] font-semibold text-[#0b1c30]">John Doe</div>
                  <div className="text-[11px] text-[#45464d]">Senior Analyst</div>
                </div>
                <div className="mt-2 flex flex-col">
                  <Link to="/settings" className="px-4 py-2 text-left text-[13px] text-slate-700 hover:bg-[#eff4ff] hover:text-black">
                    Account Settings
                  </Link>
                  <button className="px-4 py-2 text-left text-[13px] text-rose-600 hover:bg-rose-50">
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}