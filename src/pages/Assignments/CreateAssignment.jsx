import { useEffect, useState } from 'react';


const ADMIN_USERNAME = "soyeb";
const ADMIN_PASSWORD = "12345";

const CreateAssignment = () => {
    const [assignment, setAssignment] = useState({
        title: '',
        description: '',
        deadline: ''
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [loginError, setLoginError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    const handleChange = (e) => {
        setAssignment({ ...assignment, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSuccessMsg(`Assignment "${assignment.title}" created successfully!`);
        setAssignment({ title: '', description: '', deadline: '' });
        setTimeout(() => setSuccessMsg(''), 2500);
    };

    const handleLoginChange = (e) => {
        const { name, value } = e.target;
        setLoginData({ ...loginData, [name]: value });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        if (
            loginData.username === ADMIN_USERNAME &&
            loginData.password === ADMIN_PASSWORD
        ) {
            setIsLoggedIn(true);
            setLoginError('');
            localStorage.setItem('adminLoggedIn', 'true');
        } else {
            setLoginError('Invalid admin credentials.');
        }
    };

    useEffect(() => {
        const adminLoggedIn = localStorage.getItem('adminLoggedIn');
        if (adminLoggedIn) {
            setIsLoggedIn(true);
        }
    }, []);

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-100 py-8 px-2 sm:px-6 lg:px-12">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                    <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">🔒 Admin Login</h2>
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
                                placeholder="Enter admin username"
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
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">
                    <span role="img" aria-label="Create Assignment">📝</span> Create Assignment
                </h2>
                {successMsg && (
                    <div className="mb-6 bg-green-100 border border-green-300 text-green-800 rounded-lg px-4 py-3 text-center font-semibold shadow">
                        {successMsg}
                    </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Assignment Title <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="title"
                            placeholder="Assignment Title"
                            value={assignment.title}
                            onChange={handleChange}
                            required
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                        />
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Description <span className="text-red-500">*</span></label>
                        <textarea
                            name="description"
                            placeholder="Assignment Description"
                            value={assignment.description}
                            onChange={handleChange}
                            required
                            rows="4"
                            className="block w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition min-h-[40px] bg-white"
                        ></textarea>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Deadline <span className="text-red-500">*</span></label>
                        <input
                            type="date"
                            name="deadline"
                            value={assignment.deadline}
                            onChange={handleChange}
                            required
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg flex items-center gap-2 justify-center"
                    >
                        <span role="img" aria-label="Save Assignment">💾</span> Create Assignment
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateAssignment;
