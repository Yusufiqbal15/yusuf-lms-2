import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setError(''); // Clear error when user types
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            console.log('Attempting login with:', form.email);
            
            const response = await fetch('http://127.0.0.1:8000/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: form.email,
                    password: form.password
                })
            });

            console.log('Login response status:', response.status);

            if (!response.ok) {
                const errorData = await response.text();
                console.log('Login error response:', errorData);
                throw new Error('Login failed. Please check your credentials.');
            }

            const data = await response.json();
            console.log('Login successful, received data:', data);

            // Store the token in localStorage
            if (data.access_token) {
                localStorage.setItem('token', data.access_token);
                console.log('Token stored in localStorage');
                
                // Navigate to courses page or dashboard
                navigate('/my-courses');
            } else {
                throw new Error('No access token received');
            }

        } catch (err) {
            console.error('Login error:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="main">
            <div className="card" style={{ maxWidth: '400px', margin: '50px auto' }}>
                <h2 style={{ marginBottom: '20px', textAlign: 'center' }}>Login</h2>
                
                {error && (
                    <div style={{ 
                        color: 'red', 
                        backgroundColor: '#fee', 
                        padding: '10px', 
                        marginBottom: '20px', 
                        borderRadius: '4px',
                        border: '1px solid #fcc'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <input 
                        type="email" 
                        name="email" 
                        value={form.email} 
                        onChange={handleChange} 
                        placeholder="Email" 
                        required 
                        disabled={loading}
                    />
                    <input 
                        type="password" 
                        name="password" 
                        value={form.password} 
                        onChange={handleChange} 
                        placeholder="Password" 
                        required 
                        disabled={loading}
                    />
                    <button 
                        type="submit" 
                        className="btn" 
                        disabled={loading}
                        style={{ 
                            opacity: loading ? 0.6 : 1,
                            cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                
                <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '14px', color: '#666' }}>
                    <p>Test credentials:</p>
                    <p>Email: student@test.com</p>
                    <p>Password: password123</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
