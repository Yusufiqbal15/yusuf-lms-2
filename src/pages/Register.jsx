// src/pages/Register.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = e => {
        e.preventDefault();
        // TODO: Send form data to backend
        alert('✅ Registered Successfully');
        navigate('/login');
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded shadow-md w-full max-w-md space-y-4"
            >
                <h2 className="text-2xl font-bold text-center">👋 Register</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    required
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    required
                    onChange={handleChange}
                    className="w-full border px-3 py-2 rounded"
                />

                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">
                    🚀 Register
                </button>

                <p className="text-sm text-center mt-2">
                    Already have an account? <a href="/login" className="text-blue-500 underline">Login</a>
                </p>
            </form>
        </div>
    );
};

export default Register;
