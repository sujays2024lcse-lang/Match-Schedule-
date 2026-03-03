import { useEffect, useState } from 'react';
import { api } from '../api/axios.js';

export default function Dashboard() {
  const [matches, setMatches] = useState([]);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [stats, setStats] = useState({ goalsTeamA: 0, goalsTeamB: 0 });

  const load = async () => {
    try {
      const { data } = await api.get('/matches');
      setMatches(data);
    } catch (err) {
      setError('Failed to load matches');
    }
  };

  useEffect(() => { load(); }, []);

  const startEdit = (m) => {
    setEditing(m._id);
    setStats({ goalsTeamA: m.goalsTeamA ?? 0, goalsTeamB: m.goalsTeamB ?? 0 });
  };

  const saveStats = async (id) => {
    try {
      await api.put(`/matches/${id}/stats`, stats);
      setEditing(null);
      await load();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update stats');
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">⚽ Scheduled Matches</h1>
        <p className="text-gray-500">View and manage all upcoming matches</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {matches.length === 0 && (
        <div className="bg-white shadow-lg rounded-2xl p-12 text-center border border-gray-100">
          <div className="text-6xl mb-4">📋</div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">No Matches Scheduled</h2>
          <p className="text-gray-500 mb-6">There are no matches yet. Create one to get started!</p>
          <a href="/add" className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">Schedule First Match</a>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {matches.map(m => (
          <div
            key={m._id}
          className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 flex flex-col justify-between hover:shadow-2xl transition-shadow duration-300"
        >
          {/* Match Header */}
          <div className="mb-4">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-gray-800">
                  {m.teamA}
                </h3>
                <p className="text-sm text-gray-500 font-medium">vs</p>
                <h3 className="text-xl font-bold text-gray-800">
                  {m.teamB}
                </h3>
              </div>
              <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                ⚽ Football
              </span>
            </div>

            <div className="text-sm text-gray-600 space-y-2">
              <p className="flex items-center gap-2">
                <span>📍</span>
                <span><span className="font-medium">{m.venue}</span></span>
              </p>
              <p className="flex items-center gap-2">
                <span>🗓️</span>
                <span>{new Date(m.matchDate).toLocaleString()}</span>
              </p>
            </div>
          </div>

          {/* Score Section */}
          <div className="flex justify-center items-center bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg py-6 mb-4 border border-blue-100">
            <span className="text-4xl font-bold text-blue-600">
              {m.goalsTeamA ?? 0}
            </span>
            <span className="mx-4 text-2xl font-semibold text-gray-400">-</span>
            <span className="text-4xl font-bold text-blue-600">
              {m.goalsTeamB ?? 0}
            </span>
          </div>

          {/* Edit Stats Section */}
          {editing === m._id ? (
            <div className="flex flex-col gap-3">
              <div className="flex justify-center items-center gap-3">
                <input
                  type="number"
                  className="border border-gray-300 rounded-lg p-3 w-20 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={stats.goalsTeamA}
                  onChange={e =>
                    setStats({ ...stats, goalsTeamA: Number(e.target.value) })
                  }
                />
                <span className="font-semibold text-gray-500">-</span>
                <input
                  type="number"
                  className="border border-gray-300 rounded-lg p-3 w-20 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={stats.goalsTeamB}
                  onChange={e =>
                    setStats({ ...stats, goalsTeamB: Number(e.target.value) })
                  }
                />
              </div>

              <div className="flex justify-center gap-2">
                <button
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium flex-1"
                  onClick={() => saveStats(m._id)}
                >
                  Save
                </button>
                <button
                  className="border border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-100 transition font-medium flex-1"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium w-full"
              onClick={() => startEdit(m)}
            >
              ✏️ Edit Stats
            </button>
          )}
        </div>
        ))}
      </div>
    </div>
  );
}
