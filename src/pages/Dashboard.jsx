import React, { useEffect, useState } from 'react';
import API from '../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { CheckSquare, TrendingUp, Users, Package } from 'lucide-react';

const Dashboard = ({ dark, setDark, onLogout }) => {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [slowLoad, setSlowLoad] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          setLoading(true);
          const res = await API.get('/stats/summary');
          setStats(res.data);
          setLoading(false);
          return;
        } catch (err) {
          setSlowLoad(true);
          if (attempt < 3) await new Promise(r => setTimeout(r, 15000));
        }
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  const renderStats = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-slate-800 backdrop-blur-xl ring-1 ring-black/5 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-y-0.5 transition-all duration-100">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Users</p>
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md">
            <Users size={18} />
          </div>
        </div>
        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.totalUsers || 0}</p>
      </div>
      <div className="bg-white dark:bg-slate-800 backdrop-blur-xl ring-1 ring-black/5 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-y-0.5 transition-all duration-100">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Habits</p>
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md">
            <Package size={18} />
          </div>
        </div>
        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.totalHabits || 0}</p>
      </div>
      <div className="bg-white dark:bg-slate-800 backdrop-blur-xl ring-1 ring-black/5 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-y-0.5 transition-all duration-100">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Active Habits</p>
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md">
            <CheckSquare size={18} />
          </div>
        </div>
        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.activeHabits || 0}</p>
      </div>
      <div className="bg-white dark:bg-slate-800 backdrop-blur-xl ring-1 ring-black/5 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-y-0.5 transition-all duration-100">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Completed Habits</p>
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-2 rounded-md">
            <CheckSquare size={18} />
          </div>
        </div>
        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.completedHabits || 0}</p>
      </div>
    </div>
  );

  const renderChart = () => (
    <div className="bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-100 p-5 shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-100">
      <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Monthly Overview</h3>
      {loading ? (
        <div className="skeleton h-64" />
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={stats.monthlyData || []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#6366f1" />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );

  return (
    <div className="animate-fade-in-up p-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Dashboard</h1>
      {renderStats()}
      {renderChart()}
    </div>
  );
};

export default Dashboard;