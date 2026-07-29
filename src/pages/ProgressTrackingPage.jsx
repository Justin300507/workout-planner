import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import API from '../api';
import { Dumbbell, Heart, Flame, Trophy } from 'lucide-react';

const ProgressTrackingPage = () => {
    const [completedDates, setCompletedDates] = useState([]);
    const [progressPct, setProgressPct] = useState(0);

    useEffect(() => {
        const fetchCompletedDates = async () => {
            // Simulate fetching completed workout dates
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
                    <NavLink to="/dashboard" className={({ isActive }) =>
                        isActive
                            ? 'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30'
                            : 'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-orange-200/70 hover:bg-white/5 hover:text-white'
                    }>
                        <Dumbbell size={16} /> Dashboard
                    </NavLink>
                </nav>
            </aside>
            <main className="flex-1 p-6">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Progress Tracking</h1>
                <div className="grid grid-cols-10 gap-1.5">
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

export default ProgressTrackingPage;