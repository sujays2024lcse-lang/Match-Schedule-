import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import AddMatch from './pages/AddMatch.jsx';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const logout = () => { localStorage.removeItem('token'); navigate('/login'); };
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 font-bold text-2xl hover:text-blue-100 transition">
          <span className="text-3xl">⚽</span>
          Match Schedule
        </Link>
        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-blue-100 transition font-medium">Dashboard</Link>
          {token && <Link to="/add" className="hover:text-blue-100 transition font-medium">Add Match</Link>}
          {token ? (
            <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition font-medium" onClick={logout}>Logout</button>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-100 transition font-medium">Login</Link>
              <Link to="/register" className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition font-medium">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/add" element={<PrivateRoute><AddMatch /></PrivateRoute>} />
        </Routes>
      </div>
    </div>
  );
}
