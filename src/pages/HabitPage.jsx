import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const HabitPage = () => {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchHabits = async () => {
    try {
      const response = await API.get('/habits');
      setHabits(response.data);
    } catch (err) {
      setError('Failed to load habits.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleAddHabit = async (habit) => {
    try {
      const response = await API.post('/habits', habit);
      setHabits([...habits, response.data]);
    } catch (err) {
      setError('Failed to add habit.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 opacity-20 dark:opacity-10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 opacity-10 dark:opacity-[0.07] blur-3xl" />
      </div>
      <div className="w-full max-w-lg">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Your Habits</h1>
        {loading && <p>Loading...</p>}
        {error && <p className="text-red-600 dark:text-red-400">{error}</p>}
        <ul className="space-y-4">
          {habits.map(habit => (
            <li key={habit.id} className="bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-100 p-4 rounded-md shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[5px_5px_0_#0f172a] dark:hover:shadow-[5px_5px_0_#e2e8f0] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-100">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{habit.name}</h2>
              <p className="text-slate-500 dark:text-slate-400">Frequency: {habit.frequency}</p>
              <p className="text-slate-500 dark:text-slate-400">Streak: {habit.streak}</p>
            </li>
          ))}
        </ul>
        <button onClick={() => handleAddHabit({ name: 'New Habit', frequency: 'Daily', streak: 0 })} className="mt-4 px-4 py-2 rounded-md border-2 border-slate-900 dark:border-slate-100 bg-indigo-500 text-white font-bold shadow-[3px_3px_0_#0f172a] dark:shadow-[3px_3px_0_#e2e8f0] hover:shadow-[4px_4px_0_#0f172a] dark:hover:shadow-[4px_4px_0_#e2e8f0] active:shadow-none active:translate-x-0.5 active:translate-y-0.5 transition-all duration-100">Add Habit</button>
      </div>
    </div>
  );
};

export default HabitPage;