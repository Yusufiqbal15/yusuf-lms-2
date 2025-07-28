// src/pages/CreateCourse.jsx
import { useState } from 'react';


const ADMIN_USERNAME = "soyeb";
const ADMIN_PASSWORD = "12345";

const CreateCourse = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        category: '',
        price: '',
        thumbnail: null,
    });
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginData, setLoginData] = useState({ username: '', password: '' });
    const [loginError, setLoginError] = useState('');

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setFormData({
            ...formData,
            [name]: files ? files[0] : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Course Created:', formData);
        alert('✅ Course created successfully!');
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
        } else {
            setLoginError('Invalid admin credentials.');
        }
    };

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
                <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-800 mb-8 drop-shadow-lg flex items-center justify-center gap-2">🎓 Create New Course</h2>
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Course Title <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                            placeholder="e.g. Mastering React.js"
                        />
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Description <span className="text-red-500">*</span></label>
                        <textarea
                            name="description"
                            rows="4"
                            required
                            value={formData.description}
                            onChange={handleChange}
                            className="block w-full border border-green-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400 transition min-h-[40px] bg-white"
                            placeholder="Brief course overview..."
                        ></textarea>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Category <span className="text-red-500">*</span></label>
                        <select
                            name="category"
                            required
                            value={formData.category}
                            onChange={handleChange}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                        >
                            <option value="">-- Select Category --</option>
                            <option value="web">Web Development</option>
                            <option value="design">UI/UX Design</option>
                            <option value="marketing">Digital Marketing</option>
                            <option value="ai">AI & Machine Learning</option>
                        </select>
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Price (INR) <span className="text-red-500">*</span></label>
                        <input
                            type="number"
                            name="price"
                            required
                            value={formData.price}
                            onChange={handleChange}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                            placeholder="e.g. 999"
                        />
                    </div>
                    <div className="bg-green-50 rounded-xl p-5 shadow border border-green-100">
                        <label className="block text-base font-semibold text-green-900 mb-2">Thumbnail</label>
                        <input
                            type="file"
                            name="thumbnail"
                            accept="image/*"
                            onChange={handleChange}
                            className="block w-full text-base text-green-900 border border-green-200 rounded-lg cursor-pointer bg-white focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow transition-colors duration-200 text-lg flex items-center gap-2 justify-center"
                    >
                        🚀 Create Course
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateCourse;
