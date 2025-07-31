import { useState } from 'react';
import { FaBookOpen, FaCertificate, FaChalkboardTeacher, FaClipboardCheck, FaSignInAlt, FaUserGraduate, FaUsers } from 'react-icons/fa';
import { Link } from 'react-router-dom';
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

        {/* Course Creation & Analytics */}
        <div className="bg-white rounded-2xl shadow-lg border border-green-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-green-700 mb-6">Course Creation & Analytics</h3>
          <div className="flex flex-col gap-4">
            <Link to="/createcourse">
              <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-semibold w-fit">Create New Course</button>
            </Link>
            <div className="mt-4">
              <div className="font-medium text-gray-700 mb-2">Course Analytics</div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div className="bg-blue-500 h-4 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <div className="text-sm text-gray-500">Avg. Completion Rate: 80%</div>
            </div>
          </div>
        </div>

        {/* Student List & Report */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-blue-700 mb-6">Student List & Report</h3>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-blue-50">
                <th className="py-2 px-4 font-semibold text-gray-700">Name</th>
                <th className="py-2 px-4 font-semibold text-gray-700">Course</th>
                <th className="py-2 px-4 font-semibold text-gray-700">Progress</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 px-4">Amit Sharma</td>
                <td className="py-2 px-4">Spoken English Mastery</td>
                <td className="py-2 px-4">90%</td>
              </tr>
              <tr>
                <td className="py-2 px-4">Priya Singh</td>
                <td className="py-2 px-4">IELTS Preparation</td>
                <td className="py-2 px-4">75%</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Earning Summary */}
        <div className="bg-white rounded-2xl shadow-lg border border-yellow-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-yellow-700 mb-6">Earnings & Withdrawals (Last 6 Months)</h3>
          {/* Professional Grouped Bar Chart */}
          <div className="overflow-x-auto">
            <div className="flex items-end gap-6 h-48 pb-6 border-b border-gray-200">
              {/* Example grouped data for each month */}
              {[
                { month: 'Feb', total: 7000, monthEarn: 1200, pending: 500 },
                { month: 'Mar', total: 9000, monthEarn: 2000, pending: 800 },
                { month: 'Apr', total: 6000, monthEarn: 1500, pending: 400 },
                { month: 'May', total: 8000, monthEarn: 1800, pending: 600 },
                { month: 'Jun', total: 10000, monthEarn: 2500, pending: 1000 },
                { month: 'Jul', total: 5000, monthEarn: 900, pending: 300 },
              ].map((data, idx) => (
                <div key={idx} className="flex flex-col items-center w-20">
                  <div className="flex gap-1 items-end h-36">
                    {/* Total Earnings Bar */}
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-yellow-700 font-bold mb-1">₹{data.total}</span>
                      <div
                        className="w-4 rounded-t-lg bg-gradient-to-t from-yellow-400 to-yellow-600 shadow"
                        style={{ height: `${data.total / 120}px` }}
                        title={`Total: ₹${data.total}`}
                      ></div>
                    </div>
                    {/* This Month Bar */}
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-blue-700 font-bold mb-1">₹{data.monthEarn}</span>
                      <div
                        className="w-4 rounded-t-lg bg-gradient-to-t from-blue-400 to-blue-600 shadow"
                        style={{ height: `${data.monthEarn / 30}px` }}
                        title={`This Month: ₹${data.monthEarn}`}
                      ></div>
                    </div>
                    {/* Pending Withdrawal Bar */}
                    <div className="flex flex-col items-center">
                      <span className="text-xs text-red-700 font-bold mb-1">₹{data.pending}</span>
                      <div
                        className="w-4 rounded-t-lg bg-gradient-to-t from-red-400 to-red-600 shadow"
                        style={{ height: `${data.pending / 10}px` }}
                        title={`Pending: ₹${data.pending}`}
                      ></div>
                    </div>
                  </div>
                  <div className="flex gap-1 mt-2">
                    <span className="w-4 h-2 bg-yellow-400 rounded" title="Total Earnings"></span>
                    <span className="w-4 h-2 bg-blue-400 rounded" title="This Month"></span>
                    <span className="w-4 h-2 bg-red-400 rounded" title="Pending Withdrawal"></span>
                  </div>
                  <span className="text-xs mt-1 text-gray-600 font-semibold">{data.month}</span>
                </div>
              ))}
            </div>
            {/* Legend */}
            <div className="flex gap-6 justify-center mt-4">
              <div className="flex items-center gap-2"><span className="w-4 h-4 bg-yellow-400 rounded"></span><span className="text-sm text-gray-700">Total Earnings</span></div>
              <div className="flex items-center gap-2"><span className="w-4 h-4 bg-blue-400 rounded"></span><span className="text-sm text-gray-700">This Month</span></div>
              <div className="flex items-center gap-2"><span className="w-4 h-4 bg-red-400 rounded"></span><span className="text-sm text-gray-700">Pending Withdrawal</span></div>
            </div>
          </div>
        </div>

        {/* Quiz/Assignment Evaluation */}
        <div className="bg-white rounded-2xl shadow-lg border border-purple-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-purple-700 mb-6">Quiz / Assignment Evaluation</h3>
          <ul className="space-y-3">
            <li className="flex justify-between items-center">
              <span className="font-medium text-purple-900">React Quiz</span>
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded">Pending</span>
              <button className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-1 rounded">Evaluate</button>
            </li>
            <li className="flex justify-between items-center">
              <span className="font-medium text-purple-900">Python Assignment</span>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded">Evaluated</span>
              <button className="bg-gray-300 text-gray-600 px-4 py-1 rounded cursor-not-allowed" disabled>Done</button>
            </li>
          </ul>
        </div>

        {/* Withdrawal Request */}
        <div className="bg-white rounded-2xl shadow-lg border border-red-100 mb-10 p-8">
          <h3 className="text-xl font-bold text-red-700 mb-6">Withdrawal Request</h3>
          <form className="space-y-4 max-w-md">
            <input
              type="number"
              name="amount"
              placeholder="Amount (₹)"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-300"
            />
            <input
              type="text"
              name="account"
              placeholder="Account Details"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-red-300"
            />
            <button
              type="submit"
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 rounded transition"
            >
              Submit Withdrawal Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default InstructorDAshboard;
