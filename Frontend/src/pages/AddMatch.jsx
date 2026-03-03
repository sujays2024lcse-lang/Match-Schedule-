import { useState } from 'react';
import { api } from '../api/axios.js';

export default function AddMatch() {
  const [form, setForm] = useState({ teamA: '', teamB: '', matchDate: '', venue: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await api.post('/matches', form);
      setSuccess('Match created');
      setForm({ teamA: '', teamB: '', matchDate: '', venue: '' });
    } catch (err) {
      setError(err.response?.data?.error || 'Creation failed');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
        <div className="mb-8">
          <div className="inline-block text-4xl mb-3">➕</div>
          <h1 className="text-3xl font-bold text-gray-800">Schedule a New Match</h1>
          <p className="text-gray-500 mt-2">Add match details to create a new schedule</p>
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2">
            <span>⚠️</span>
            <p>{error}</p>
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4 flex items-center gap-2">
            <span>✅</span>
            <p>{success}</p>
          </div>
        )}
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Team A</label>
              <input 
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                name="teamA" 
                placeholder="e.g., Manchester United" 
                value={form.teamA} 
                onChange={onChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Team B</label>
              <input 
                className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                name="teamB" 
                placeholder="e.g., Liverpool" 
                value={form.teamB} 
                onChange={onChange}
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Match Date & Time</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              name="matchDate" 
              type="datetime-local" 
              value={form.matchDate} 
              onChange={onChange}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Venue</label>
            <input 
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
              name="venue" 
              placeholder="e.g., Old Trafford" 
              value={form.venue} 
              onChange={onChange}
              required
            />
          </div>
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition mt-6" type="submit">Create Match</button>
        </form>
      </div>
    </div>
  );
}
