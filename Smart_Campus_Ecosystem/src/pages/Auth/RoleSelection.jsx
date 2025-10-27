import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { FiUsers, FiBookOpen, FiShield, FiArrowRight, FiAlertCircle } from 'react-icons/fi';

export default function RoleSelection() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [fadeIn, setFadeIn] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setFadeIn(true);
    
    // Check for error in URL params
    const error = searchParams.get('error');
    if (error === 'google_oauth_not_configured') {
      setErrorMessage('Google Sign-In is not configured yet. Please use email/password login or contact the administrator.');
    } else if (error === 'authentication_failed') {
      setErrorMessage('Authentication failed. Please try again.');
    } else if (error === 'token_generation_failed') {
      setErrorMessage('Failed to generate authentication token. Please try again.');
    }
    
    // Prevent back navigation to protected pages after logout
    const preventBack = () => {
      window.history.pushState(null, '', window.location.href);
    };
    
    preventBack();
    window.addEventListener('popstate', preventBack);
    
    return () => {
      window.removeEventListener('popstate', preventBack);
    };
  }, [searchParams]);

  const roles = [
    {
      id: 'student',
      title: 'Student Login',
      description: 'Access student portal for events, clubs, and campus activities',
      icon: FiUsers,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-900/30',
      borderColor: 'border-blue-500',
    },
    {
      id: 'faculty',
      title: 'Faculty Login',
      description: 'Faculty access for event management and student feedback',
      icon: FiBookOpen,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-900/30',
      borderColor: 'border-emerald-500',
    },
    {
      id: 'admin',
      title: 'Admin Login',
      description: 'Administrative panel for campus management and oversight',
      icon: FiShield,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-900/30',
      borderColor: 'border-purple-500',
    },
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    navigate(`/login/${roleId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <style>{`
        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-40px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(40px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .slide-down { animation: slideInDown 0.7s ease-out; }
        .slide-up { animation: slideInUp 0.8s ease-out; animation-delay: 0.2s; }
        .pulse-animation { animation: pulse-slow 3s ease-in-out infinite; }
      `}</style>

      {/* Navigation Bar */}
      <nav className="bg-gray-900/50 backdrop-blur-md shadow-sm border-b border-gray-700 slide-down">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SC</span>
            </div>
            <span className="text-xl font-bold text-white">Smart Campus</span>
          </div>
          <p className="text-gray-400 text-sm md:text-base">Select Your Role to Continue</p>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center py-16 px-4">
        <div className="max-w-6xl w-full">
          {/* Error Alert */}
          {errorMessage && (
            <div className="mb-8 p-4 bg-red-900/30 border-l-4 border-red-500 rounded-lg flex items-start space-x-3 animate-pulse">
              <FiAlertCircle className="text-red-400 mt-0.5 flex-shrink-0" size={20} />
              <div>
                <p className="text-red-300 font-medium">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Header */}
          <div className={`text-center mb-20 transition-all duration-1000 ${fadeIn ? 'slide-down' : 'opacity-0'}`}>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Welcome to Smart Campus
            </h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Choose your role to access the Smart Campus Ecosystem — Your unified platform<br />
              for campus-wide communication and activity management.
            </p>
          </div>

          {/* Role Cards */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-10 mb-20 transition-all duration-1000 ${fadeIn ? 'slide-up' : 'opacity-0'}`}>
            {roles.map((role, index) => {
              const Icon = role.icon;
              return (
                <button
                  key={role.id}
                  onClick={() => handleRoleSelect(role.id)}
                  className={`group relative overflow-hidden rounded-2xl p-10 border-2 ${role.borderColor} ${role.bgColor} backdrop-blur-sm hover:scale-105 transition-all duration-300 text-left cursor-pointer min-h-80`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Gradient Background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${role.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

                  {/* Content */}
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Icon */}
                    <div className={`inline-flex w-fit p-4 rounded-2xl bg-gradient-to-r ${role.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="text-white" size={40} />
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-white mb-3">{role.title}</h2>

                    {/* Description */}
                    <p className="text-gray-300 mb-auto leading-relaxed">{role.description}</p>

                    {/* CTA */}
                    <div className="flex items-center text-white font-bold mt-6 group-hover:translate-x-2 transition-transform duration-300 pt-4 border-t border-gray-700/50">
                      <span>Continue</span>
                      <FiArrowRight className="ml-2" size={20} />
                    </div>
                  </div>

                  {/* Hover Border Animation */}
                  <div className={`absolute inset-0 border-2 ${role.borderColor} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                </button>
              );
            })}
          </div>

          {/* Features Section */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 py-16 border-t border-gray-700 transition-all duration-1000 ${fadeIn ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '0.4s' }}>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-blue-900/40 mb-4 border border-blue-500/20">
                <FiUsers className="text-blue-400" size={28} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Unified Platform</h3>
              <p className="text-gray-400">All campus activities in one place</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-emerald-900/40 mb-4 border border-emerald-500/20">
                <FiBookOpen className="text-emerald-400" size={28} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Role-Based Access</h3>
              <p className="text-gray-400">Customized experience for each role</p>
            </div>
            <div className="text-center">
              <div className="inline-flex p-4 rounded-full bg-purple-900/40 mb-4 border border-purple-500/20">
                <FiShield className="text-purple-400" size={28} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Secure Access</h3>
              <p className="text-gray-400">Enterprise-grade security</p>
            </div>
          </div>

          {/* Sign Up Section */}
          <div className={`py-8 border-t border-gray-700 text-center transition-all duration-1000 ${fadeIn ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: '0.5s' }}>
            <p className="text-gray-400 mb-4">Don't have an account yet?</p>
            <Link
              to="/register"
              className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold rounded-lg hover:from-blue-700 hover:to-blue-800 transition duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Create New Account
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900/50 border-t border-gray-700 py-8 text-center">
        <p className="text-gray-500 text-sm">
          &copy; 2025 Smart Campus Ecosystem. All rights reserved. | KLH University
        </p>
      </footer>
    </div>
  );
}
