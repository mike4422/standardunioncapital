// client/src/components/dashboard/DashboardSidebar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  CreditCard,
  ArrowUpRight,
  ArrowDownLeft,
  PieChart,
  ShieldCheck,
  Settings,
  LogOut,
  ChevronDown,
  ChevronRight,
  FileText,
  Smartphone,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  DollarSign,
} from 'lucide-react';

export default function DashboardSidebar() {
  const location = useLocation();
  const [openSections, setOpenSections] = useState({
    accounts: true,
    payments: false,
    cards: false,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="w-72 lg:w-64 bg-white dark:bg-[#1e2937] border-r border-gray-200 dark:border-gray-700 flex flex-col h-full overflow-y-auto">
      {/* Logo */}
      <div className="px-6 py-8 border-b border-gray-200 dark:border-gray-700">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary rounded-3xl flex items-center justify-center text-white text-2xl font-bold">S</div>
          <span className="text-2xl font-semibold tracking-tight text-dark dark:text-white">Standard Union</span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {/* Overview */}
        <Link
          to="/dashboard"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <Home className="w-5 h-5" />
          Overview
        </Link>

        {/* Accounts */}
        <div>
          <button
            onClick={() => toggleSection('accounts')}
            className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5" />
              Accounts
            </div>
            {openSections.accounts ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
          {openSections.accounts && (
            <div className="ml-9 mt-1 space-y-1">
              <Link to="/dashboard/accounts/checking" className="block px-4 py-2 text-sm text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Checking Account</Link>
              <Link to="/dashboard/accounts/savings" className="block px-4 py-2 text-sm text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Savings Account</Link>
              <Link to="/dashboard/accounts/credit-cards" className="block px-4 py-2 text-sm text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Credit Cards</Link>
              <Link to="/dashboard/loans" className="block px-4 py-2 text-sm text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Loans / Mortgages</Link>
              <Link to="/dashboard/investments" className="block px-4 py-2 text-sm text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Investment Accounts</Link>
            </div>
          )}
        </div>

        {/* Payments & Transfers */}
        <div>
          <button
            onClick={() => toggleSection('payments')}
            className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <ArrowUpRight className="w-5 h-5" />
              Payments & Transfers
            </div>
            {openSections.payments ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
          {openSections.payments && (
            <div className="ml-9 mt-1 space-y-1 text-sm">
              <Link to="/dashboard/transfers" className="block px-4 py-2 text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Transfer Money</Link>
              <Link to="/dashboard/send-money" className="block px-4 py-2 text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Send Money (Zelle / P2P)</Link>
              <Link to="/dashboard/pay-bills" className="block px-4 py-2 text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Pay Bills</Link>
              <Link to="/dashboard/wire" className="block px-4 py-2 text-dark/70 dark:text-gray-400 hover:text-dark dark:hover:text-white">Wire Transfers</Link>
            </div>
          )}
        </div>

        {/* Activity */}
        <Link
          to="/dashboard/activity"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard/activity') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <FileText className="w-5 h-5" />
          Activity
        </Link>

        {/* Cards */}
        <Link
          to="/dashboard/cards"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard/cards') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <CreditCard className="w-5 h-5" />
          Cards
        </Link>

        {/* Deposits */}
        <Link
          to="/dashboard/deposits"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard/deposits') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <DollarSign className="w-5 h-5" />
          Deposits
        </Link>

        {/* Security */}
        <Link
          to="/dashboard/security"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard/security') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <ShieldCheck className="w-5 h-5" />
          Security
        </Link>

        {/* Settings */}
        <Link
          to="/dashboard/settings"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard/settings') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <Settings className="w-5 h-5" />
          Settings
        </Link>

        {/* Support */}
        <Link
          to="/dashboard/support"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard/support') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <HelpCircle className="w-5 h-5" />
          Support
        </Link>

        {/* Extras */}
        <Link
          to="/dashboard/rewards"
          className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
            isActive('/dashboard/rewards') ? 'bg-primary text-white' : 'text-dark/80 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <TrendingUp className="w-5 h-5" />
          Rewards & Extras
        </Link>
      </nav>

      {/* Bottom - Logout */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 mt-auto">
        <button
          onClick={() => {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }}
          className="flex items-center gap-3 px-4 py-3 w-full text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all"
        >
          <LogOut className="w-5 h-5" />
          Log Out
        </button>
      </div>
    </div>
  );
}