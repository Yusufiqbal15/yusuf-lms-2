import React, { useState } from 'react';

const Settings = () => {
    const [form, setForm] = useState({
        password: '',
        confirmPassword: '',
        notifications: true,
        theme: 'light'
    });

    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) {
            alert('❌ Passwords do not match.');
        } else {
            alert('✅ Settings saved successfully!');
        }
    };

    return (
        <div className="main">
            <div className="card">
                <h3>⚙️ Account Settings</h3>
                <form onSubmit={handleSubmit}>
                    <h4>🔒 Change Password</h4>
                    <input
                        type="password"
                        name="password"
                        placeholder="New Password"
                        value={form.password}
                        onChange={handleChange}
                    />
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                    />

                    <h4>🔔 Notifications</h4>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <input
                            type="checkbox"
                            name="notifications"
                            checked={form.notifications}
                            onChange={handleChange}
                        />
                        Receive Email Notifications
                    </label>

                    <h4>🎨 Theme Preference</h4>
                    <select name="theme" value={form.theme} onChange={handleChange}>
                        <option value="light">🌞 Light</option>
                        <option value="dark">🌚 Dark</option>
                    </select>

                    <button type="submit">💾 Save Settings</button>
                </form>
            </div>
        </div>
    );
};

export default Settings;
