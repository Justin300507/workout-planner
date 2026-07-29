import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import API from '../api';
import { Dumbbell, Flame, Heart } from 'lucide-react';

const WorkoutPlansPage = () => {
    const [workoutPlans, setWorkoutPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchWorkoutPlans = async () => {
            try {
                const response = await API.get('/workout-plans');
                setWorkoutPlans(response.data);
            } catch (err) {
                setError('Failed to fetch workout plans.');
            } finally {
                setLoading(false);
            }
        };
        fetchWorkoutPlans();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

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
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Workout Plans</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {workoutPlans.map((plan) => (
                        <div key={plan.id} className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 p-5 shadow-[6px_6px_16px_rgba(0,0,0,0.06),-4px_-4px_12px_rgba(255,255,255,0.7)] dark:shadow-[6px_6px_16px_rgba(0,0,0,0.3)] hover:shadow-[8px_8px_20px_rgba(0,0,0,0.08),-4px_-4px_12px_rgba(255,255,255,0.8)] transition-all duration-200">
                            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{plan.title}</h2>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{plan.description}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-orange-600 font-bold">{plan.duration} mins</span>
                                <Flame size={20} className="text-orange-500" />
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default WorkoutPlansPage;