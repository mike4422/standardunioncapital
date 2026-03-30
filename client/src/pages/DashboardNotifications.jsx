// client/src/pages/DashboardNotifications.jsx
import React, { useState, useEffect } from 'react';
import { Bell, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DashboardNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const navigate = useNavigate();

  // Fetch real notifications from backend
  const fetchNotifications = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/notifications', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) throw new Error('Failed to load notifications');

      const data = await response.json();
      setNotifications(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Mark all as read
  const markAllAsRead = async () => {
    const token = localStorage.getItem('token');
    try {
      await fetch('http://localhost:5000/api/auth/notifications/mark-all-read', {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      fetchNotifications(); // Refresh the list
    } catch (err) {
      console.error(err);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (activeTab === 'unread') return n.unread;
    if (activeTab === 'read') return !n.unread;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-dark dark:text-white">Notifications</h1>
          <p className="text-dark/70 dark:text-gray-400 mt-1">Stay updated with your account activity</p>
        </div>

        <button
          onClick={markAllAsRead}
          className="btn-primary px-6 py-3 text-sm font-medium flex items-center gap-2"
        >
          <CheckCircle className="w-4 h-4" />
          Mark all as read
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-6">
        {['all', 'unread', 'read'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-8 py-4 text-sm font-medium capitalize transition-colors border-b-2 ${
              activeTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white'
            }`}
          >
            {tab === 'all' ? 'All' : tab === 'unread' ? 'Unread' : 'Read'}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {loading ? (
          <div className="bg-white dark:bg-[#1e2937] rounded-3xl p-12 text-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
            <p className="mt-6 text-dark/70 dark:text-gray-400">Loading notifications...</p>
          </div>
        ) : error ? (
          <div className="bg-white dark:bg-[#1e2937] rounded-3xl p-12 text-center text-red-500">
            {error}
          </div>
        ) : filteredNotifications.length === 0 ? (
          <div className="bg-white dark:bg-[#1e2937] rounded-3xl p-12 text-center">
            <Bell className="w-12 h-12 mx-auto text-dark/30 dark:text-gray-500" />
            <p className="mt-6 text-dark/70 dark:text-gray-400 text-lg">No notifications yet</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white dark:bg-[#1e2937] rounded-3xl p-6 flex gap-4 hover:shadow-md transition-all ${
                notification.unread ? 'border-l-4 border-primary' : ''
              }`}
            >
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-semibold text-dark dark:text-white">{notification.title}</h4>
                  <span className="text-xs text-dark/50 dark:text-gray-500 whitespace-nowrap">
                    {notification.time}
                  </span>
                </div>
                <p className="text-dark/70 dark:text-gray-400 text-sm mt-1">{notification.message}</p>
              </div>

              {notification.unread && (
                <div className="w-3 h-3 bg-primary rounded-full mt-2 flex-shrink-0" />
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}