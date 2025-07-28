
import { useState } from 'react';
import { FaBookOpen, FaCertificate, FaChalkboardTeacher, FaClipboardCheck, FaSignInAlt, FaSignOutAlt, FaUserPlus, FaUsers, FaUserShield } from 'react-icons/fa';

const adminStats = [
  { id: 1, label: 'Total Students', value: 120, icon: <FaUsers className="text-blue-600 text-2xl" /> },
  { id: 2, label: 'Courses', value: 18, icon: <FaBookOpen className="text-green-600 text-2xl" /> },
  { id: 3, label: 'Assignments', value: 45, icon: <FaClipboardCheck className="text-yellow-500 text-2xl" /> },
  { id: 4, label: 'Instructors', value: 7, icon: <FaChalkboardTeacher className="text-purple-600 text-2xl" /> },
  { id: 5, label: 'Certificates Issued', value: 30, icon: <FaCertificate className="text-pink-500 text-2xl" /> },
];

const tabs = [
  { key: 'dashboard', label: 'Dashboard', icon: <FaUserShield className="inline mr-1" /> },
  { key: 'students', label: 'Manage Students', icon: <FaUsers className="inline mr-1" /> },
  { key: 'courses', label: 'Manage Courses', icon: <FaBookOpen className="inline mr-1" /> },
  { key: 'assignments', label: 'Manage Assignments', icon: <FaClipboardCheck className="inline mr-1" /> },
  { key: 'instructors', label: 'Manage Instructors', icon: <FaChalkboardTeacher className="inline mr-1" /> },
  { key: 'certificates', label: 'Certificates', icon: <FaCertificate className="inline mr-1" /> },
];

function AdminPanel() {
  const [isAuth, setIsAuth] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [tab, setTab] = useState('dashboard');
  const [form, setForm] = useState({ username: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  // Mock login/register handlers
  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleLogin = e => {
    e.preventDefault();
    if (!form.username || !form.password) return setError('All fields required');
    if (form.username !== 'soyeb' || form.password !== '12345') {
      setError('Invalid username or password');
      return;
    }
    setIsAuth(true);
    setError('');
  };
  const handleRegister = e => {
    e.preventDefault();
    if (!form.username || !form.password || !form.confirm) return setError('All fields required');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    setIsAuth(true);
    setError('');
  };
  const handleLogout = () => {
    setIsAuth(false);
    setForm({ username: '', password: '', confirm: '' });
    setTab('dashboard');
  };

  // Tab content mockups
  const renderTab = () => {
    switch (tab) {
      case 'dashboard':
        return (
          <div>
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mb-12">
              {adminStats.map(stat => (
                <div key={stat.id} className="bg-white border border-blue-100 p-7 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300">
                  <div className="mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-blue-900 mb-1">{stat.value}</div>
                  <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-8 mb-4">
              <button className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-xl shadow flex flex-col items-center transition-colors duration-200">
                <span className="text-2xl mb-2">🎥</span>
                Start Live Class
              </button>
              <button className="bg-gradient-to-r from-blue-500 to-green-400 hover:from-blue-600 hover:to-green-500 text-white font-bold py-4 px-6 rounded-xl shadow flex flex-col items-center transition-colors duration-200">
                <span className="text-2xl mb-2">⬆️</span>
                Upload Recording
              </button>
              <button className="bg-gradient-to-r from-green-400 to-blue-500 hover:from-green-500 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow flex flex-col items-center transition-colors duration-200">
                <span className="text-2xl mb-2">👥</span>
                Manage Users
              </button>
              <button className="bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-yellow-500 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl shadow flex flex-col items-center transition-colors duration-200">
                <span className="text-2xl mb-2">📄</span>
                Manage Certificates
              </button>
              <button className="bg-gradient-to-r from-purple-400 to-blue-500 hover:from-purple-500 hover:to-blue-600 text-white font-bold py-4 px-6 rounded-xl shadow flex flex-col items-center transition-colors duration-200">
                <span className="text-2xl mb-2">📚</span>
                Manage Courses
              </button>
              <button className="bg-gradient-to-r from-pink-400 to-green-500 hover:from-pink-500 hover:to-green-600 text-white font-bold py-4 px-6 rounded-xl shadow flex flex-col items-center transition-colors duration-200">
                <span className="text-2xl mb-2">📝</span>
                Manage Assignments
              </button>
            </div>
            <div className="text-center text-gray-500">Welcome to the Admin Dashboard. Use the options above to manage the LMS.</div>
          </div>
        );
      case 'students':
        return <div className="bg-white rounded-xl p-8 shadow text-center">Student management coming soon...</div>;
      case 'courses':
        return <div className="bg-white rounded-xl p-8 shadow text-center">Course management coming soon...</div>;
      case 'assignments':
        return <div className="bg-white rounded-xl p-8 shadow text-center">Assignment management coming soon...</div>;
      case 'instructors':
        return <div className="bg-white rounded-xl p-8 shadow text-center">Instructor management coming soon...</div>;
      case 'certificates':
        return <div className="bg-white rounded-xl p-8 shadow text-center">Certificate management coming soon...</div>;
      default:
        return null;
    }
  };

  // Auth UI
  if (!isAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
          <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
            <FaUserShield className="mr-2" /> Admin {isRegister ? 'Register' : 'Login'}
          </h2>
          <form onSubmit={isRegister ? handleRegister : handleLogin} className="space-y-4">
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
              value={form.username}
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
  }

  // Main admin panel UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-blue-800 drop-shadow-lg flex items-center">
            <FaUserShield className="mr-2" /> Admin Panel
          </h2>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-2 rounded shadow transition"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center px-4 py-2 rounded-full font-semibold transition border ${tab === t.key ? 'bg-green-600 text-white border-green-600 shadow' : 'bg-white text-green-800 border-green-200 hover:bg-green-50'}`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>
        {renderTab()}
      </div>
    </div>
  );
}

export default AdminPanel;
