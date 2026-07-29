import React, { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import API from '../api';
import { Dumbbell } from 'lucide-react';

const CreateWorkoutPlanPage = () => {
    const [workoutName, setWorkoutName] = useState('');
    const [exercises, setExercises] = useState(['']);
    const navigate = useNavigate();

    const handleAddExercise = () => {
        setExercises([...exercises, '']);
    };

    const handleExerciseChange = (index, value) => {
        const newExercises = [...exercises];
        newExercises[index] = value;
        setExercises(newExercises);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await API.post('/workouts', { name: workoutName, exercises });
            navigate('/dashboard');
        } catch (error) {
            console.error('Error creating workout plan:', error);
        }
    };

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
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Create Workout Plan</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Workout Name</label>
                        <input
                            type="text"
                            value={workoutName}
                            onChange={(e) => setWorkoutName(e.target.value)}
                            className="mt-1 block w-full rounded-2xl border border-slate-300 dark:border-slate-700 p-2 shadow-[6px_6px_16px_rgba(0,0,0,0.06),-4px_-4px_12px_rgba(255,255,255,0.7)] dark:shadow-[6px_6px_16px_rgba(0,0,0,0.3)]"
                            required
                        />
                    </div>
                    {exercises.map((exercise, index) => (
                        <div key={index} className="flex items-center space-x-2">
                            <input
                                type="text"
                                value={exercise}
                                onChange={(e) => handleExerciseChange(index, e.target.value)}
                                className="mt-1 block w-full rounded-2xl border border-slate-300 dark:border-slate-700 p-2 shadow-[6px_6px_16px_rgba(0,0,0,0.06),-4px_-4px_12px_rgba(255,255,255,0.7)] dark:shadow-[6px_6px_16px_rgba(0,0,0,0.3)]"
                                placeholder="Exercise"
                                required
                            />
                            <button type="button" onClick={handleAddExercise} className="rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white p-2 shadow-lg hover:opacity-90 transition-opacity duration-200">
                                Add
                            </button>
                        </div>
                    ))}
                    <button type="submit" className="rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white p-2 shadow-lg hover:opacity-90 transition-opacity duration-200">
                        Create Workout Plan
                    </button>
                </form>
            </main>
        </div>
    );
};

export default CreateWorkoutPlanPage;