import React, { useState } from 'react';

const UserProfile = () => {
    const [profile, setProfile] = useState({
        name: 'Soyeb',
        email: 'soyeb@example.com',
        phone: '9976543224',
        role: 'Student'
    });

    const handleChange = (e) => {
        setProfile({ ...profile, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('✅ Profile Updated!');
    };

    return (
        <div className="main">
            <div className="card">
                <h3>🧑‍🎓 User Profile</h3>
                <form onSubmit={handleSubmit}>
                    <input type="text" name="name" value={profile.name} onChange={handleChange} placeholder="Full Name" />
                    <input type="email" name="email" value={profile.email} onChange={handleChange} placeholder="Email" />
                    <input type="text" name="phone" value={profile.phone} onChange={handleChange} placeholder="Phone Number" />
                    <input type="text" name="role" value={profile.role} readOnly />
                    <button type="submit">💾 Save Changes</button>
                </form>
            </div>
        </div>
    );
};

export default UserProfile;
