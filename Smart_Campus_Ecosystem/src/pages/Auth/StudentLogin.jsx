import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiAlertCircle, FiEye, FiEyeOff, FiArrowLeft, FiUsers } from 'react-icons/fi';
import authService from '../../api/authService';
import { useAuth } from '../../context/AuthContext';

export default function StudentLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    setFadeIn(true);
  }, []);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login(
        formData.email,
        formData.password
      );

      const { token, user } = response;

      // Validate user role
      if (user.role !== 'student') {
        setError('This account is not a student account. Please use the appropriate login page.');
        setLoading(false);
        return;
      }

      // Update global auth context
      if (typeof login === 'function') {
        login({ token, user });
      } else {
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(user));
      }

      navigate('/dashboard');
    } catch (err) {
      console.error('Login error:', err);
      const errorMsg = err.response?.data?.message || err.message || 'Login failed. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <style>{`
        @keyframes slideInDown {
          from { opacity: 0; transform: translateY(-40px); filter: blur(4px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-50px) skewX(10deg); filter: blur(4px); }
          to { opacity: 1; transform: translateX(0) skewX(0); filter: blur(0); }
        }
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(50px) skewX(-10deg); filter: blur(4px); }
          to { opacity: 1; transform: translateX(0) skewX(0); filter: blur(0); }
        }
        .slide-down { animation: slideInDown 0.7s ease-out; }
        .slide-left { animation: slideInLeft 0.8s ease-out; }
        .slide-right { animation: slideInRight 0.8s ease-out; }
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

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-900/30 border border-blue-500">
              <FiUsers className="text-blue-400" size={18} />
              <span className="text-blue-400 font-semibold text-sm">Student</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Section */}
      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12">
            {/* Left Hero */}
            <div className={`text-center lg:text-left transition-all duration-1000 ${fadeIn ? 'slide-left' : 'opacity-0'}`}>
              <div className="inline-flex items-center justify-center lg:justify-start w-16 h-16 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 rounded-2xl mb-6 shadow-lg">
                <FiUsers className="text-white" size={32} />
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                Student Portal
              </h1>

              <p className="text-lg text-gray-400 mb-8">
                Connect with your campus community, discover events, join clubs, manage lost items, and stay updated with campus announcements — all in one unified platform.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Discover & Join Events</h3>
                    <p className="text-gray-400 text-sm">Participate in campus events and activities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Manage Clubs</h3>
                    <p className="text-gray-400 text-sm">Join clubs and connect with like-minded students</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mt-1">
                    <span className="text-white text-sm font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Report Lost & Found Items</h3>
                    <p className="text-gray-400 text-sm">Easily report and find lost items on campus</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Login Card */}
            <div className={`bg-gray-800/50 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-gray-700 transition-all duration-1000 ${fadeIn ? 'slide-right' : 'opacity-0'}`}>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-2xl font-bold text-white">Student Login</h2>
                <button
                  onClick={() => navigate('/role-selection')}
                  className="p-2 hover:bg-gray-700 rounded-lg transition flex items-center space-x-1 text-gray-400 hover:text-white text-sm"
                >
                  <FiArrowLeft size={18} />
                  <span>Back</span>
                </button>
              </div>
              <p className="text-gray-400 mb-6">Sign in with your student email</p>

              {error && (
                <div className="mb-6 p-4 bg-red-900 bg-opacity-30 border-l-4 border-red-500 rounded-lg flex items-start space-x-3">
                  <FiAlertCircle className="text-red-400 mt-0.5 flex-shrink-0" size={20} />
                  <p className="text-red-300 font-medium">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Divider */}
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-600"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-gray-800 text-gray-400">Continue with email</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Email Address</label>
                  <div className="relative">
                    <FiMail className="absolute left-4 top-4 text-gray-500" size={20} />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@university.edu"
                      className="w-full pl-12 pr-4 py-3 border border-gray-600 bg-gray-700/50 text-white rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-900 transition"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">Password</label>
                  <div className="relative">
                    <FiLock className="absolute left-4 top-4 text-gray-500" size={20} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="w-full pl-12 pr-12 py-3 border border-gray-600 bg-gray-700/50 text-white rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-900 transition"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-4 text-gray-500 hover:text-gray-300 transition"
                    >
                      {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
                    </button>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Link to="/forgot-password" className="text-sm text-blue-400 hover:text-blue-300 font-medium transition">
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-bold py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {loading ? 'Signing in...' : 'Sign In as Student'}
                </button>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-600"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-800 text-gray-400">Don't have an account?</span>
                  </div>
                </div>

                <Link
                  to="/register"
                  className="w-full block text-center py-3 border-2 border-blue-500 text-blue-400 font-bold rounded-lg hover:bg-blue-900 hover:bg-opacity-30 transition"
                >
                  Create Student Account
                </Link>
              </form>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-gray-900/50 border-t border-gray-700 text-white py-8 text-center">
        <p className="text-gray-400">&copy; 2025 Smart Campus. All rights reserved.</p>
      </footer>
    </div>
  );
}
