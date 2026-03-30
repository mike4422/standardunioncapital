// client/src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import DashboardLayout from '../components/dashboard/DashboardLayout';
import { ArrowUpRight, ArrowDownLeft, CreditCard, PiggyBank, TrendingUp, Plus } from 'lucide-react';

export default function Dashboard() {
  const [user, setUser] = useState({ fullName: '', balance: 0, accountNumber: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch real user data (balance, name, etc.)
  useEffect(() => {
    const fetchDashboardData = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const res = await fetch('http://localhost:5000/api/auth/me', {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) throw new Error('Failed to load dashboard');

        const data = await res.json();
        setUser({
          fullName: data.fullName,
          balance: Number(data.balance || 0),
          accountNumber: data.accountNumber,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const quickActions = [
    { label: 'Transfer', icon: ArrowUpRight, color: 'bg-emerald-500' },
    { label: 'Pay Bill', icon: ArrowDownLeft, color: 'bg-amber-500' },
    { label: 'Deposit', icon: Plus, color: 'bg-blue-500' },
  ];

  // Placeholder recent transactions (replace with real API later)
  const recentTransactions = [
    { id: 1, title: 'Starbucks', amount: -89.99, time: 'Today' },
    { id: 2, title: 'Salary Deposit', amount: 3250, time: 'Yesterday' },
    { id: 3, title: 'Amazon', amount: -142.5, time: '2 days ago' },
  ];

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin w-10 h-10 border-4 border-primary border-t-transparent rounded-full"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-dark dark:text-white">
            Good morning, {user.fullName.split(' ')[0]} 👋
          </h1>
          <p className="text-dark/70 dark:text-gray-400 mt-1">Here's what's happening with your money today</p>
        </div>

        {/* Total Balance Hero Card */}
        <div className="bg-gradient-to-r from-primary to-[#003d66] text-white rounded-3xl p-8 lg:p-10 shadow-xl mb-10">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white/80 text-sm tracking-widest">TOTAL BALANCE</p>
              <p className="text-5xl lg:text-6xl font-semibold mt-3">
                ${user.balance.toLocaleString('en-US')}
              </p>
              <p className="text-white/70 text-sm mt-2">Available • USD</p>
            </div>
            <div className="text-right">
              <div className="bg-white/20 text-white text-xs px-4 py-2 rounded-2xl inline-flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                All accounts
              </div>
            </div>
          </div>
        </div>

        {/* Accounts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Savings Account */}
          <div className="bg-white dark:bg-[#1e2937] rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <PiggyBank className="w-8 h-8 text-emerald-500" />
                <div>
                  <p className="font-semibold text-dark dark:text-white">Savings</p>
                  <p className="text-xs text-dark/50 dark:text-gray-400">•••• {user.accountNumber?.slice(-4) || '0000'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-emerald-500 font-semibold">$2,840.00</p>
              </div>
            </div>
          </div>

          {/* Current Account */}
          <div className="bg-white dark:bg-[#1e2937] rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CreditCard className="w-8 h-8 text-blue-500" />
                <div>
                  <p className="font-semibold text-dark dark:text-white">Current</p>
                  <p className="text-xs text-dark/50 dark:text-gray-400">•••• {user.accountNumber?.slice(-4) || '0000'}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-blue-500 font-semibold">$1,120.45</p>
              </div>
            </div>
          </div>

          {/* Fixed Deposit */}
          <div className="bg-white dark:bg-[#1e2937] rounded-3xl p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-amber-500" />
                <div>
                  <p className="font-semibold text-dark dark:text-white">Fixed Deposit</p>
                  <p className="text-xs text-dark/50 dark:text-gray-400">Maturing in 45 days</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-amber-500 font-semibold">$8,500.00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Quick Transfer */}
          <div className="lg:col-span-5 bg-white dark:bg-[#1e2937] rounded-3xl p-8">
            <h3 className="font-semibold text-lg text-dark dark:text-white mb-6">Quick Transfer</h3>
            <div className="space-y-6">
              <div>
                <label className="text-xs text-dark/70 dark:text-gray-400 block mb-2">To Account Number</label>
                <input type="text" className="input" placeholder="Enter account number" />
              </div>
              <div>
                <label className="text-xs text-dark/70 dark:text-gray-400 block mb-2">Amount (USD)</label>
                <input type="text" className="input" placeholder="0.00" />
              </div>
              <button className="btn-primary w-full py-4 text-lg">Send Money Instantly</button>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="lg:col-span-7 bg-white dark:bg-[#1e2937] rounded-3xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-semibold text-lg text-dark dark:text-white">Recent Activity</h3>
              <button className="text-primary text-sm font-medium">View all</button>
            </div>

            <div className="space-y-5">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-9 h-9 rounded-2xl flex items-center justify-center ${tx.amount > 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                      {tx.amount > 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-medium text-dark dark:text-white">{tx.title}</p>
                      <p className="text-xs text-dark/50 dark:text-gray-400">{tx.time}</p>
                    </div>
                  </div>
                  <p className={`font-semibold ${tx.amount > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}