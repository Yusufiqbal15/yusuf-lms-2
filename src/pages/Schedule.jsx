import { useState } from 'react';
import { FaCalendarAlt } from 'react-icons/fa';

const schedules = [
  {
    id: 1,
    title: 'Spoken English - Live Session',
    date: '2025-07-28',
    time: '16:00',
    platform: 'English Class Pvt Ltd',
    instructor: 'Ms. Johnson',
    link: '/live-class',
    isNative: true,
  },
  {
    id: 2,
    title: 'English Grammar Workshop',
    date: '2025-07-29',
    time: '18:30',
    platform: 'English Class Pvt Ltd',
    instructor: 'Mr. Smith',
    link: '/live-class',
    isNative: true,
  },
  {
    id: 3,
    title: 'IELTS Preparation Q&A',
    date: '2025-07-30',
    time: '15:00',
    platform: 'English Class Pvt Ltd',
    instructor: 'Ms. Patel',
    link: '/live-class',
    isNative: true,
  },
  {
    id: 4,
    title: 'Business English Communication',
    date: '2025-07-31',
    time: '17:00',
    platform: 'English Class Pvt Ltd',
    instructor: 'Mr. Brown',
    link: '/live-class',
    isNative: true,
  },
  {
    id: 5,
    title: 'English for Kids - Fun Class',
    date: '2025-08-01',
    time: '19:00',
    platform: 'English Class Pvt Ltd',
    instructor: 'Ms. Green',
    link: '/live-class',
    isNative: true,
  },
];


const STUDENT_USERNAME = "soyeb";
const STUDENT_PASSWORD = "12345";

const Schedule = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (
      loginData.username === STUDENT_USERNAME &&
      loginData.password === STUDENT_PASSWORD
    ) {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid student credentials.');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-green-100">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">🧑‍🎓 Student Login</h2>
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-base font-semibold text-green-900 mb-2">Username</label>
              <input
                type="text"
                name="username"
                required
                value={loginData.username}
                onChange={handleLoginChange}
                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                placeholder="Enter student username"
              />
            </div>
            <div>
              <label className="block text-base font-semibold text-green-900 mb-2">Password</label>
              <input
                type="password"
                name="password"
                required
                value={loginData.password}
                onChange={handleLoginChange}
                className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                placeholder="Enter password"
              />
            </div>
            {loginError && <div className="text-red-500 text-sm text-center">{loginError}</div>}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg flex items-center gap-2 justify-center"
            >
              🔑 Login
            </button>
            <div className="text-xs text-gray-400 text-center mt-2">Demo: soyeb / 12345</div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg flex items-center justify-center gap-2">
          <FaCalendarAlt className="text-green-600" /> Class Schedule
        </h2>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {schedules.map((s) => (
            <div key={s.id} className="bg-white border border-green-100 rounded-2xl shadow-lg flex flex-col p-6 hover:shadow-2xl transition-shadow duration-300">
              <div className="flex-1 flex flex-col gap-2">
                <div className="text-lg font-bold text-green-900 mb-1 truncate">{s.title}</div>
                <div className="text-sm text-gray-600 mb-1">👨‍🏫 {s.instructor}</div>
                <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                  <FaCalendarAlt className="inline mr-1 text-green-400" />
                  {s.date} @ {s.time}
                </div>
                <div className="text-xs text-blue-700 mb-1">Platform: <span className="font-semibold">{s.platform}</span></div>
              </div>
              <div className="mt-4">
                {s.isNative ? (
                  <a
                    href={s.link}
                    className="w-full block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
                  >
                    Join Class
                  </a>
                ) : (
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
                  >
                    Join Class
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default Schedule;
