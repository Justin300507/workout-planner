import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import API from '../api';
import { Dumbbell, Heart, Flame, Trophy } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({ total_members: 0, active_today: 0, revenue_this_month: 0, classes_today: 0 });
    const [completedDates, setCompletedDates] = useState([]);
    const [progressPct, setProgressPct] = useState(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await API.get('/stats/summary');
                setStats(response.data);
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        fetchStats();
    }, []);

    useEffect(() => {
        // Simulate fetching completed workout dates
        const fetchCompletedDates = async () => {
            // This should be replaced with actual API call
            const dates = Array.from({ length: 30 }, (_, i) => i); // Simulated last 30 days
            setCompletedDates(dates);
            setProgressPct(75); // Simulated progress percentage
        };
        fetchCompletedDates();
    }, []);

    const last30 = Array.from({ length: 30 }, (_, i) => ({
        date: i,
        active: completedDates.includes(i),
    }));

    return (
        <div className="min-h-screen bg-orange-50/50 dark:bg-slate-900 flex">
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="animate-float-slow absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 opacity-20 dark:opacity-10 blur-3xl" />
                <div className="animate-float-slower absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 opacity-10 dark:opacity-[0.07] blur-3xl" />
            </div>
            <aside className="w-56 bg-gradient-to-b from-slate-950 via-slate-950 to-orange-950 text-orange-100 flex flex-col px-3 py-4 fixed h-full z-10">
                <div className="flex items-center gap-2 px-2 mb-6">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                        <span className="text-white text-sm font-bold">A</span>
                    </div>
                    <span className="font-bold text-lg bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">Workout Planner</span>
                </div>
                <nav className="flex-1 space-y-0.5">
                    <NavLink to="/dashboard" className={navClass}>
                        <Dumbbell size={16} /> Dashboard
                    </NavLink>
                </nav>
            </aside>
            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 p-5 shadow-[6px_6px_16px_rgba(0,0,0,0.06),-4px_-4px_12px_rgba(255,255,255,0.7)] dark:shadow-[6px_6px_16px_rgba(0,0,0,0.3)] hover:shadow-[8px_8px_20px_rgba(0,0,0,0.08),-4px_-4px_12px_rgba(255,255,255,0.8)] transition-all duration-200 backdrop-blur-xl ring-1 ring-black/5 hover:-translate-y-0.5">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Members</p>
                            <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/40 dark:to-orange-900/20 p-2 rounded-2xl">
                                <Dumbbell size={18} className="text-orange-600 dark:text-orange-400" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.total_members}</p>
                    </div>
                    <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 p-5 shadow-[6px_6px_16px_rgba(0,0,0,0.06),-4px_-4px_12px_rgba(255,255,255,0.7)] dark:shadow-[6px_6px_16px_rgba(0,0,0,0.3)] hover:shadow-[8px_8px_20px_rgba(0,0,0,0.08),-4px_-4px_12px_rgba(255,255,255,0.8)] transition-all duration-200 backdrop-blur-xl ring-1 ring-black/5 hover:-translate-y-0.5">
                        <div className="flex items-center justify-between mb-3">
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Active Today</p>
                            <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/40 dark:to-orange-900/20 p-2 rounded-2xl">
                                <Heart size={18} className="text-orange-600 dark:text-orange-400" />
                            </div>
                        </div>
                        <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{stats.active_today}</p>
                    </div>
                </div>
                <div className="grid grid-cols-10 gap-1.5 mt-6">
                    {last30.map((day, index) => (
                        <div key={day.date} style={{ animationDelay: `${index * 60}ms` }}
                            className={`animate-pop w-full aspect-square rounded-md ${day.active ? 'bg-gradient-to-br from-orange-500 to-amber-500' : 'bg-slate-100 dark:bg-slate-800'}`} />
                    ))}
                </div>
                <div className="relative w-28 h-28 mx-auto mt-6">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">{progressPct}%</span>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;