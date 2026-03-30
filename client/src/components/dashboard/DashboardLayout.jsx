// client/src/components/dashboard/DashboardLayout.jsx
import React, { useEffect } from 'react';
import DashboardSidebar from './DashboardSidebar';
import DashboardTopbar from './DashboardTopbar';

export default function DashboardLayout({ children }) {
  // Apply dark mode preference from localStorage
  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode') === 'true';
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return (
    <div className="flex h-screen bg-[#F8F9FC] dark:bg-[#0F172A] transition-colors duration-300">
      {/* Sidebar - Fixed width */}
      <div className="hidden lg:flex">
        <DashboardSidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <DashboardTopbar />

        {/* Main Dashboard Content */}
        <main className="flex-1 overflow-auto bg-white dark:bg-[#1E2937] shadow-inner transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}