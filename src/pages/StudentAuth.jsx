import { useState } from 'react';
import { FaSignInAlt, FaUserGraduate, FaUserPlus } from 'react-icons/fa';

const StudentAuth = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = e => {
    e.preventDefault();
    if (!form.email || !form.password) return setError('All fields required');
    setError('');
    alert('Login successful! (Demo)');
  };

  const handleRegister = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.confirm) return setError('All fields required');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setError('');
    alert('Registration successful! (Demo)');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
        <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
          <FaUserGraduate className="mr-2" /> Student {isRegister ? 'Register' : 'Login'}
        </h2>
        <form onSubmit={isRegister ? handleRegister : handleLogin} className="space-y-4">
          {isRegister && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={form.name}
              onChange={handleInput}
            />
          )}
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
          {isRegister && (
            <input
              type="password"
              name="confirm"
              placeholder="Confirm Password"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={form.confirm}
              onChange={handleInput}
            />
          )}
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition"
          >
            {isRegister ? <FaUserPlus className="inline mr-1" /> : <FaSignInAlt className="inline mr-1" />} {isRegister ? 'Register' : 'Login'}
          </button>
        </form>
        <div className="mt-4 text-center">
          <button
            className="text-blue-600 hover:underline text-sm"
            onClick={() => { setIsRegister(r => !r); setError(''); }}
          >
            {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentAuth;
