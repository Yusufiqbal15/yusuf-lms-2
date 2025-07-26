
import React, { useState, useRef, useEffect } from 'react';
import { FaUserCircle, FaBars, FaSignOutAlt, FaCog, FaUser } from 'react-icons/fa';

const Header = ({ onMenuClick }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const user = {
    name: 'Mohd Soyeb',
    email: 'soyeb@example.com'
  };

  const handleLogout = () => {
    localStorage.clear();
    alert("🔓 Logged out!");
    window.location.href = "/login";
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="bg-white shadow flex items-center justify-between px-4 py-3">
      <button className="text-2xl text-gray-600 md:hidden" onClick={onMenuClick}>
        <FaBars />
      </button>

      <div className="relative ml-auto" ref={dropdownRef}>
        <button
          className="flex items-center space-x-2"
          onClick={() => setDropdownOpen(!dropdownOpen)}
        >
          <FaUserCircle className="text-3xl text-blue-600" />
          <span className="hidden md:block text-sm font-medium text-gray-700">{user.name}</span>
        </button>

        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow z-10">
            <div className="px-4 py-2 border-b text-sm text-gray-700">{user.email}</div>
            <a
              href="/user-profile"
              className="block px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
            >
              <FaUser /> Profile
            </a>
            <a
              href="/settings"
              className="block px-4 py-2 text-sm hover:bg-gray-100 flex items-center gap-2"
            >
              <FaCog /> Settings
            </a>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm hover:bg-red-100 text-red-600 flex items-center gap-2"
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
