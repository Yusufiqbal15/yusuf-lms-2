import React from 'react';

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome</h1>
      <button className="mt-2 px-4 py-2 bg-gray-200">Logout</button>
      <h2 className="text-xl mt-6 font-semibold">Dashboard Overview</h2>
      <ul className="mt-4 space-y-2">
        <li>📚 Total Courses: 12</li>
        <li>💰 Earnings: ₹25,000</li>
        <li>🎥 Upcoming Classes: 4</li>
      </ul>
    </div>
  );
};

export default Dashboard;
