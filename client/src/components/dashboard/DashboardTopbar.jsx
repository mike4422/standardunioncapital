// client/src/components/dashboard/DashboardTopbar.jsx
import React, { useState, useEffect } from 'react';
import { Bell, Sun, Moon, LogOut, User, Settings, ShieldCheck, HelpCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DashboardTopbar() {
  const [user, setUser] = useState({ fullName: '', email: '', profilePictureUrl: '' });
  const [darkMode, setDarkMode] = useState(localStorage.getItem('darkMode') === 'true');
  const [showDropdown, setShowDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0); // Will come from real API later
  const navigate = useNavigate();

  // Fetch user data from backend
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const response = await fetch('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data);
        }
      } catch (error) {
        console.error('Failed to fetch user:', error);
      }
    };

    fetchUser();
  }, []);

  // Dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
    }
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="h-16 bg-white dark:bg-[#1e2937] border-b border-gray-200 dark:border-gray-700 px-6 flex items-center justify-between">
      
      {/* Left side - Bank name */}
      <div className="flex items-center gap-3">
        <div className="text-primary text-2xl font-bold tracking-tight">Standard Union Capital</div>
      </div>

      <div className="flex items-center gap-6">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-colors"
          >
            <Bell className="w-5 h-5 text-dark/70 dark:text-gray-300" />
            
            {/* Dynamic badge - only shows if unreadCount > 0 */}
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-4 bg-red-500 text-white text-[10px] font-medium rounded-full flex items-center justify-center px-1">
                +{unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotifications && (
            <div className="absolute top-14 right-0 bg-white dark:bg-[#1e2937] shadow-2xl rounded-3xl py-2 w-80 border border-gray-100 dark:border-gray-700 z-50 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-dark dark:text-white">Notifications</h3>
              </div>

              <div className="max-h-96 overflow-auto">
                {/* Empty state - no fake data */}
                <div className="px-6 py-12 text-center">
                  <Bell className="w-10 h-10 mx-auto text-dark/30 dark:text-gray-500" />
                  <p className="mt-4 text-dark/70 dark:text-gray-400">No new notifications</p>
                </div>
              </div>

              <div className="px-6 py-3 text-center border-t border-gray-100 dark:border-gray-700">
                <button
                  onClick={() => {
                    setShowNotifications(false);
                    navigate('/dashboard/notifications');
                  }}
                  className="text-primary text-sm font-medium hover:underline"
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl transition-colors"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-dark/70 dark:text-gray-300" />
          ) : (
            <Moon className="w-5 h-5 text-dark/70 dark:text-gray-300" />
          )}
        </button>

        {/* User Profile */}
        <div 
          className="flex items-center gap-3 cursor-pointer relative group"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <div className="text-right">
            <p className="text-sm font-semibold text-dark dark:text-white">
              {user.fullName || 'Loading...'}
            </p>
            <p className="text-xs text-dark/50 dark:text-gray-400">
              {user.email}
            </p>
          </div>

          {/* Avatar */}
          <div className="w-9 h-9 bg-primary/10 dark:bg-primary/20 rounded-2xl flex items-center justify-center overflow-hidden border border-white dark:border-gray-700 shadow-sm">
            {user.profilePictureUrl ? (
              <img 
                src={user.profilePictureUrl} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-primary" />
            )}
          </div>
        </div>

        {/* Profile Dropdown */}
        {showDropdown && (
          <div className="absolute top-14 right-6 bg-white dark:bg-[#1e2937] shadow-2xl rounded-3xl py-2 w-64 border border-gray-100 dark:border-gray-700 z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center overflow-hidden">
                  {user.profilePictureUrl ? (
                    <img src={user.profilePictureUrl} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-6 h-6 text-primary" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-dark dark:text-white">{user.fullName}</p>
                  <p className="text-xs text-dark/50 dark:text-gray-400">{user.email}</p>
                </div>
              </div>
            </div>

            <button onClick={() => { setShowDropdown(false); navigate('/dashboard/profile'); }} className="flex items-center gap-3 px-6 py-3 w-full hover:bg-gray-100 dark:hover:bg-gray-800 text-dark dark:text-white">
              <User className="w-4 h-4" /> Profile
            </button>

            <button onClick={() => { setShowDropdown(false); navigate('/dashboard/security'); }} className="flex items-center gap-3 px-6 py-3 w-full hover:bg-gray-100 dark:hover:bg-gray-800 text-dark dark:text-white">
              <ShieldCheck className="w-4 h-4" /> Security
            </button>

            <button onClick={() => { setShowDropdown(false); navigate('/dashboard/settings'); }} className="flex items-center gap-3 px-6 py-3 w-full hover:bg-gray-100 dark:hover:bg-gray-800 text-dark dark:text-white">
              <Settings className="w-4 h-4" /> Settings
            </button>

            <button onClick={() => { setShowDropdown(false); navigate('/dashboard/help'); }} className="flex items-center gap-3 px-6 py-3 w-full hover:bg-gray-100 dark:hover:bg-gray-800 text-dark dark:text-white">
              <HelpCircle className="w-4 h-4" /> Help & Support
            </button>

            <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>

            <button onClick={() => { setShowDropdown(false); handleLogout(); }} className="flex items-center gap-3 px-6 py-3 w-full hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 font-medium">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}