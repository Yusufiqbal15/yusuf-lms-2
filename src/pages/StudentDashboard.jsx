import { useState } from 'react';
import { FaBook, FaCertificate, FaChalkboardTeacher, FaClipboardList, FaSignInAlt, FaUserGraduate } from 'react-icons/fa';

const stats = [
  {
    id: 1,
    label: 'Courses Enrolled',
    value: 5,
    icon: <FaBook className="text-green-600 text-2xl" />,
  },
  {
    id: 2,
    label: 'Assignments Submitted',
    value: 12,
    icon: <FaClipboardList className="text-blue-600 text-2xl" />,
  },
  {
    id: 3,
    label: 'Certificates Earned',
    value: 3,
    icon: <FaCertificate className="text-yellow-500 text-2xl" />,
  },
  {
    id: 4,
    label: 'Live Classes Attended',
    value: 8,
    icon: <FaChalkboardTeacher className="text-purple-600 text-2xl" />,
  },
];

const StudentDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [showRegister, setShowRegister] = useState(false);
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' });
  const [registerError, setRegisterError] = useState('');

  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleLogin = e => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('All fields required');
      return;
    }
    if (form.email === 'soyeb@email.com' && form.password === '12345') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid email or password');
    }
  };

  const handleRegisterInput = e => setRegisterForm({ ...registerForm, [e.target.name]: e.target.value });
  const handleRegisterSubmit = e => {
    e.preventDefault();
    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      setRegisterError('All fields required');
      return;
    }
    setShowRegister(false);
    setRegisterError('');
    alert('Registration successful!');
    setRegisterForm({ name: '', email: '', password: '' });
  };

  const handleGoogleRegister = () => {
    alert('Register with Google (demo)');
  };
  const handleFacebookRegister = () => {
    alert('Register with Facebook (demo)');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setForm({ email: '', password: '' });
    setError('');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
          {!showRegister ? (
            <>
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
              <div className="text-center mt-4">
                <span className="text-gray-600">Don't have an account?</span>
                <button
                  type="button"
                  className="ml-2 text-blue-600 font-semibold hover:underline"
                  onClick={() => setShowRegister(true)}
                >
                  Register
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
                <FaUserGraduate className="mr-2" /> Student Registration
              </h2>
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={registerForm.name}
                  onChange={handleRegisterInput}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={registerForm.email}
                  onChange={handleRegisterInput}
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={registerForm.password}
                  onChange={handleRegisterInput}
                />
                {registerError && <div className="text-red-500 text-sm text-center">{registerError}</div>}
                <button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition"
                >
                  Register
                </button>
              </form>
              <div className="flex flex-col gap-3 mt-6">
                <button onClick={handleGoogleRegister} type="button" className="w-full py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded flex items-center justify-center gap-2 transition">
                  <span className="mr-2">G</span> Register with Google
                </button>
                <button onClick={handleFacebookRegister} type="button" className="w-full py-2 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded flex items-center justify-center gap-2 transition">
                  <span className="mr-2">f</span> Register with Facebook
                </button>
              </div>
              <div className="text-center mt-4">
                <span className="text-gray-600">Already have an account?</span>
                <button
                  type="button"
                  className="ml-2 text-green-600 font-semibold hover:underline"
                  onClick={() => setShowRegister(false)}
                >
                  Login
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-5xl">
        <div className="flex justify-end mb-4">
          <button
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded shadow transition"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">👩‍🎓 Student Dashboard</h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 justify-center">
          {stats.map(stat => (
            <div
              key={stat.id}
              className="bg-white border border-green-100 p-8 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold text-green-900 mb-1">{stat.value}</div>
              <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
