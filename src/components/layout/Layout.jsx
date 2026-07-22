import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-[#f8f9ff] text-slate-900">
      {/* Global Sidebar */}
      <Sidebar />
      
      <div className="flex flex-1 flex-col h-screen overflow-hidden">
        {/* Global Header */}
        <TopNav />
        
        {/* Dynamic Page Content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}