

import { useState } from 'react';

const STUDENT_USERNAME = "soyeb";
const STUDENT_PASSWORD = "12345";

const MyLiveClasses = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [loginError, setLoginError] = useState('');

    const myClasses = [
        { id: 1, title: 'Spoken English - Live Session', date: '2025-07-20', joined: true },
        { id: 2, title: 'English Grammar Workshop', date: '2025-07-26', joined: false },
        { id: 3, title: 'IELTS Preparation Q&A', date: '2025-07-30', joined: false },
        { id: 4, title: 'Business English Communication', date: '2025-07-31', joined: false },
        { id: 5, title: 'English for Kids - Fun Class', date: '2025-08-01', joined: false },
    ];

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
                        {/* <div className="text-xs text-gray-400 text-center mt-2">Demo: soyeb / 12345</div> */}
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12 flex items-center justify-center">
            <div className="w-full max-w-5xl">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-10 drop-shadow-lg">🧑‍🎓 My Live Classes</h2>
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {myClasses.map((c) => (
                        <div
                            key={c.id}
                            className="bg-white border border-green-100 p-6 rounded-2xl shadow-lg flex flex-col hover:shadow-2xl transition-shadow duration-300"
                        >
                            <h4 className="text-lg font-semibold text-green-900 mb-2 truncate">{c.title}</h4>
                            <p className="text-sm text-gray-600 mb-3"><span className="font-medium text-green-700">Date:</span> {c.date}</p>
                            {c.joined ? (
                                <span className="inline-block bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-xs shadow mb-2">✅ Attended</span>
                            ) : (
                                <a
                                    className="inline-block bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition-colors duration-200 text-center"
                                    href="/live-class"
                                >
                                    Join Class
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyLiveClasses;
