


import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';


import Navbar from './Navbar';

const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    // You can fetch role from user context or hardcode for testing
    const userRole = 'student'; // or 'instructor', 'admin'

    return (
        <div className="flex">
          

            <div className="flex-1 min-h-screen bg-gray-100">
               <Navbar/>
                <main className="p-4">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
