import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import WorkoutPlansPage from './pages/WorkoutPlansPage';
import CreateWorkoutPlanPage from './pages/CreateWorkoutPlanPage';
import EditWorkoutPlanPage from './pages/EditWorkoutPlanPage';
import ProgressTrackingPage from './pages/ProgressTrackingPage';
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

const PrivateRoute = ({ children }) =>
  localStorage.getItem('token') ? children : <Navigate to="/login" replace />;

function AppRoutes() {
  const navigate = useNavigate();
  const [dark, setDark] = React.useState(() => localStorage.getItem('theme') === 'dark');

  React.useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const onLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('display_name');
    localStorage.removeItem('user_id');
    localStorage.removeItem('user_email');
    navigate('/login');
  };

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<PrivateRoute><Dashboard dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="/workout_plans" element={<PrivateRoute><WorkoutPlansPage dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="/workout_plans/create" element={<PrivateRoute><CreateWorkoutPlanPage dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="/workout_plans/edit/:id" element={<PrivateRoute><EditWorkoutPlanPage dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="/progress" element={<PrivateRoute><ProgressTrackingPage dark={dark} setDark={setDark} onLogout={onLogout} /></PrivateRoute>} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (<BrowserRouter><AppRoutes /></BrowserRouter>);
}