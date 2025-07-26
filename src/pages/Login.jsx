import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLogin = (e) => {
        e.preventDefault();
        // TODO: Add actual login logic
        console.log('Logging in with', form);
        navigate('/');
    };

    return (
        <div className="main">
            <div className="card" style={{ maxWidth: '400px', margin: '50px auto' }}>
                <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Login</h2>
                <form onSubmit={handleLogin}>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
                    <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" required />
                    <button type="submit" className="btn">Login</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
