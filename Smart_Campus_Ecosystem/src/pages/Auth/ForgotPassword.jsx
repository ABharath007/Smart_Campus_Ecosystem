import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiArrowLeft, FiAlertCircle, FiCheck } from 'react-icons/fi';
import AuthLayout from '../../layouts/AuthLayout';
import authService from '../../api/authService';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await authService.forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <AuthLayout>
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-12 h-12 bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <FiCheck className="text-green-600" size={24} />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Check Your Email</h2>
          <p className="text-gray-400 mb-6">
            We've sent a password reset link to <span className="font-semibold">{email}</span>.
            Check your email and click the link to reset your password.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center text-blue-600 hover:text-blue-300 font-semibold"
          >
            <FiArrowLeft className="mr-2" size={20} />
            Back to Login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
        <p className="text-gray-400 mb-6">
          Enter your email address and we'll send you a link to reset your password.
        </p>

        {error && (
          <div className="mb-4 p-4 bg-red-900 border border-red-200 rounded-lg flex items-start space-x-3">
            <FiAlertCircle className="text-red-600 mt-0.5" size={20} />
            <p className="text-red-300">{error}</p>
          </div>
        )}

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-1">
            Email Address
          </label>
          <div className="relative">
            <FiMail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="you@example.com"
              className="w-full pl-10 pr-4 py-2 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 font-semibold"
        >
          {loading ? 'Sending...' : 'Send Reset Link'}
        </button>

        <div className="text-center mt-6">
          <Link
            to="/login"
            className="inline-flex items-center text-blue-600 hover:text-blue-300 font-semibold"
          >
            <FiArrowLeft className="mr-2" size={20} />
            Back to Login
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
}
