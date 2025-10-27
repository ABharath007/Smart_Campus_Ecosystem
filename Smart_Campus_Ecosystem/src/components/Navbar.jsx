import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiBell, FiUser, FiLogOut } from 'react-icons/fi';
import { IoMdArrowDropdown } from 'react-icons/io';
import NotificationBell from './NotificationBell';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/role-selection', { replace: true });
    // Clear browser history to prevent back navigation
    window.history.pushState(null, '', '/role-selection');
  };

  return (
    <nav className="bg-gray-900 shadow-lg sticky top-0 z-40 border-b border-gray-700">
      <style>{`
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
            filter: blur(2px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(10px);
            filter: blur(2px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        .slide-down { animation: slideInDown 0.5s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .slide-up { animation: slideInUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .nav-link-hover:hover { animation: slideInUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1); }
      `}</style>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - Left Side */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SC</span>
            </div>
            <span className="text-xl font-bold text-white">Smart Campus</span>
          </Link>

          {/* Right Side Icons */}
          <div className="flex items-center space-x-4">
            <NotificationBell />

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition"
              >
                <FiUser size={20} />
                <IoMdArrowDropdown size={16} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-gray-800 rounded-lg shadow-2xl py-2 slide-up border border-gray-700">
                  <div className="px-4 py-2 border-b border-gray-700">
                    <p className="font-semibold text-white">{user.name || 'User'}</p>
                    <p className="text-sm text-gray-400">{user.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-gray-300 hover:bg-gray-700 transition duration-300 transform hover:translate-x-2"
                  >
                    <FiUser className="inline mr-2" />
                    My Profile
                  </Link>
                  <Link
                    to="/settings"
                    className="block px-4 py-2 text-gray-300 hover:bg-gray-700 transition duration-300 transform hover:translate-x-2"
                  >
                    Settings
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-red-400 hover:bg-gray-700 transition duration-300 transform hover:translate-x-2"
                  >
                    <FiLogOut className="inline mr-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-300"
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>


      </div>
    </nav>
  );
}
