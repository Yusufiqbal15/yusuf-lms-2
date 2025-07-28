import { useState } from 'react';
import { FaSignInAlt, FaUserGraduate } from 'react-icons/fa';

const StudentLogin = ({ onLogin }) => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = e => {
    e.preventDefault();
    if (!form.email || !form.password) return setError('All fields required');
    setError('');
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
        <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
          <FaUserGraduate className="mr-2" /> Student Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
            value={form.email}
            onChange={handleInput}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
            value={form.password}
            onChange={handleInput}
          />
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition"
          >
            <FaSignInAlt className="inline mr-1" /> Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentLogin;
