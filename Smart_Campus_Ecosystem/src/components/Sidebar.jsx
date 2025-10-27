import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiCalendar, FiUsers, FiSearch, FiMessageSquare, FiUser, FiMenu, FiX, FiLayout } from 'react-icons/fi';
import { MdDashboard, MdAdminPanelSettings } from 'react-icons/md';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { icon: MdDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: FiCalendar, label: 'Events', path: '/events' },
    { icon: FiUsers, label: 'Clubs', path: '/clubs' },
    { icon: FiSearch, label: 'Lost & Found', path: '/lost-found' },
    { icon: FiMessageSquare, label: 'Feedback', path: '/feedback' },
    { icon: FiCalendar, label: 'Calendar', path: '/calendar' },
    { icon: FiUser, label: 'Profile', path: '/profile' },
  ];

  const adminItems = user.role === 'admin' ? [
    { icon: MdAdminPanelSettings, label: 'Admin Panel', path: '/admin' },
  ] : [];

  const allItems = [...menuItems, ...adminItems];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 md:hidden bg-blue-600 text-white p-3 rounded-full shadow-lg"
      >
        {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed md:sticky top-16 md:top-16 left-0 w-64 h-[calc(100vh-64px)] bg-gray-900 text-white transition-transform duration-300 ease-in-out z-40 overflow-y-auto`}
      >
        <div className="p-6">
          <h2 className="text-2xl font-bold text-blue-400 mb-8">Campus Hub</h2>

          <nav className="space-y-2">
            {allItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition ${
                    isActive(item.path)
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-gray-700">
            <div className="flex items-center space-x-3 px-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">
                {(user.name || 'U').charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{user.name || 'User'}</p>
                <p className="text-xs text-gray-400 truncate">{user.email}</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
