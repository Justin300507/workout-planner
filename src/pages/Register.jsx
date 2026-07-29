import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { Heart } from 'lucide-react';

const Register = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const response = await API.post('/auth/signup', { email, password });
            localStorage.setItem('token', response.data.access_token);
            navigate('/dashboard');
        } catch (err) {
            setError('Registration failed. Please try again.');
            console.error('Registration error:', err);
        }
    };

    return (
        <div className="min-h-screen bg-orange-50/50 dark:bg-slate-900 flex items-center justify-center">
            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 p-8 shadow-[6px_6px_16px_rgba(0,0,0,0.06),-4px_-4px_12px_rgba(255,255,255,0.7)] dark:shadow-[6px_6px_16px_rgba(0,0,0,0.3)] hover:shadow-[8px_8px_20px_rgba(0,0,0,0.08),-4px_-4px_12px_rgba(255,255,255,0.8)] transition-all duration-200 w-full max-w-md">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">Join Workout Planner</h1>
                {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
                <form onSubmit={handleRegister}>
                    <div className="mb-4">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full p-2 rounded-2xl border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="w-full p-2 rounded-2xl border border-slate-300 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:opacity-90 text-white rounded-2xl p-2 transition-transform duration-150 active:scale-90">
                        <Heart size={16} className="inline-block mr-2" /> Register
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Register;