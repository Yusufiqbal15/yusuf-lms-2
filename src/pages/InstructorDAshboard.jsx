import { useState } from 'react';
import { FaBookOpen, FaCertificate, FaChalkboardTeacher, FaClipboardCheck, FaSignInAlt, FaUserGraduate, FaUsers } from 'react-icons/fa';

const instructorStats = [
  {
    id: 1,
    label: 'Courses Taught',
    value: 4,
    icon: <FaBookOpen className="text-green-600 text-2xl" />,
  },
  {
    id: 2,
    label: 'Assignments Created',
    value: 15,
    icon: <FaClipboardCheck className="text-blue-600 text-2xl" />,
  },
  {
    id: 3,
    label: 'Students Enrolled',
    value: 80,
    icon: <FaUsers className="text-purple-600 text-2xl" />,
  },
  {
    id: 4,
    label: 'Live Classes Hosted',
    value: 10,
    icon: <FaChalkboardTeacher className="text-yellow-500 text-2xl" />,
  },
  {
    id: 5,
    label: 'Certificates Issued',
    value: 9,
    icon: <FaCertificate className="text-pink-500 text-2xl" />,
  },
];

const managementSections = [
  {
    title: 'Manage Courses',
    description: 'Create, edit, or delete your courses and manage content.',
    icon: <FaBookOpen className="text-green-600 text-3xl mb-2" />,
  },
  {
    title: 'Assignments',
    description: 'Create and review assignments, and grade submissions.',
    icon: <FaClipboardCheck className="text-blue-600 text-3xl mb-2" />,
  },
  {
    title: 'Students',
    description: 'Monitor student progress and engagement in your courses.',
    icon: <FaUsers className="text-purple-600 text-3xl mb-2" />,
  },
  {
    title: 'Live Classes',
    description: 'Schedule and host live classes for your students.',
    icon: <FaChalkboardTeacher className="text-yellow-500 text-3xl mb-2" />,
  },
  {
    title: 'Certificates',
    description: 'Issue and manage certificates for course completion.',
    icon: <FaCertificate className="text-pink-500 text-3xl mb-2" />,
  },
];

const InstructorDAshboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleInput = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleLogin = e => {
    e.preventDefault();
    if (!form.username || !form.password) return setError('All fields required');
    if (form.username !== 'soyeb' || form.password !== '12345') {
      setError('Invalid username or password');
      return;
    }
    setIsLoggedIn(true);
    setError('');
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border-t-4 border-green-400">
          <h2 className="text-2xl font-bold text-center text-green-800 mb-6 flex items-center justify-center">
            <FaUserGraduate className="mr-2" /> Instructor Login
          </h2>
          <form onSubmit={handleLogin} className="space-y-4">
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
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">👨‍🏫 Instructor Dashboard</h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mb-12">
          {instructorStats.map(stat => (
            <div
              key={stat.id}
              className="bg-white border border-green-100 p-7 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold text-green-900 mb-1">{stat.value}</div>
              <div className="text-base text-gray-600 text-center font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {managementSections.map((section, idx) => (
            <div
              key={idx}
              className="bg-white border border-blue-100 p-8 rounded-2xl shadow-lg flex flex-col items-center hover:shadow-2xl transition-shadow duration-300"
            >
              {section.icon}
              <div className="text-lg font-bold text-blue-900 mb-2 text-center">{section.title}</div>
              <div className="text-gray-600 text-center text-sm">{section.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InstructorDAshboard;
