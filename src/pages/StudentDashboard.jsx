import { useState } from 'react';
import { FaBook, FaCertificate, FaChalkboardTeacher, FaClipboardList, FaSignInAlt, FaUserGraduate } from 'react-icons/fa';
import { Link } from 'react-router-dom';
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
      <div className="w-full max-w-6xl">
        <div className="flex justify-end mb-4">
          <button
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded shadow transition"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">👩‍🎓 Student Dashboard</h2>

        {/* Stats Overview */}
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 justify-center mb-12">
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

        {/* My Courses */}
        <div className="bg-white rounded-2xl shadow-lg border border-green-100 mb-10 p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-green-700">My Courses</h3>
            <Link to="/mycourse"> <button className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded shadow transition">
              My Course
            </button></Link>
          </div>
          <ul className="space-y-3">
            <li className="flex justify-between items-center">
              <span className="font-medium text-green-900">Spoken English Mastery</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded">Ongoing</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium text-green-900">IELTS Preparation</span>
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded">Upcoming</span>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium text-green-900">Business English Communication</span>
              <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded">Completed</span>
            </li>
          </ul>
        </div>

        {/* Upcoming Live Classes */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-blue-700 mb-6">Upcoming Live Classes</h3>
          <ul className="space-y-3">
            <li className="flex justify-between items-center">
              <span className="font-medium text-blue-900">IELTS Speaking Practice</span>
              <span className="text-sm text-gray-600">Aug 2, 2025 - 7:00 PM</span>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded">Join</button>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium text-blue-900">Business Email Writing</span>
              <span className="text-sm text-gray-600">Aug 3, 2025 - 6:00 PM</span>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded">Join</button>
            </li>
          </ul>
        </div>

        {/* Progress Report */}
        <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-yellow-700 mb-6">Progress Report</h3>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <div className="font-medium text-gray-700 mb-2">Course Completion</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div className="bg-green-500 h-4 rounded-full" style={{ width: '75%' }}></div>
              </div>
              <div className="text-sm text-gray-500">75% completed</div>
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-700 mb-2">Assignments</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div className="bg-blue-500 h-4 rounded-full" style={{ width: '60%' }}></div>
              </div>
              <div className="text-sm text-gray-500">60% submitted</div>
            </div>
            <div className="flex-1">
              <div className="font-medium text-gray-700 mb-2">Live Classes</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div className="bg-purple-500 h-4 rounded-full" style={{ width: '40%' }}></div>
              </div>
              <div className="text-sm text-gray-500">40% attended</div>
            </div>
          </div>
        </div>

        {/* Certificates Wallet / Purchase History */}
        <div className="bg-white rounded-2xl shadow-lg border border-green-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-green-700 mb-6">Certificates Wallet & Purchase History</h3>
          <ul className="space-y-3">
            <li className="flex justify-between items-center">
              <span className="font-medium text-green-900">Spoken English Mastery Certificate</span>
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded">View</button>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium text-green-900">IELTS Preparation Certificate</span>
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded">View</button>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium text-green-900">Business English Communication Certificate</span>
              <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded">View</button>
            </li>
          </ul>
          <div className="mt-6">
            <h4 className="text-lg font-semibold text-gray-700 mb-2">Purchase History</h4>
            <ul className="space-y-2">
              <li className="flex justify-between items-center text-sm">
                <span>Spoken English Mastery</span>
                <span className="text-gray-500">Purchased on 2025-07-01</span>
              </li>
              <li className="flex justify-between items-center text-sm">
                <span>IELTS Preparation</span>
                <span className="text-gray-500">Purchased on 2025-07-10</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Support Ticket System */}
        <div className="bg-white rounded-2xl shadow-lg border border-red-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-red-700 mb-6">Support Ticket System</h3>
          <form className="space-y-4">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-300"
            />
            <textarea
              name="message"
              placeholder="Describe your issue..."
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-300"
              rows={3}
            />
            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded transition"
            >
              Submit Ticket
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
