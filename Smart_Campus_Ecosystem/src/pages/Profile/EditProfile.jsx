import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import authService from '../../api/authService';

export default function EditProfile() {
  const navigate = useNavigate();
  const [initializing, setInitializing] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    rollNumber: '',
  });

  useEffect(() => {
    let isMounted = true;

    const hydrateProfile = async () => {
      try {
        const cachedUser = JSON.parse(localStorage.getItem('user') || '{}');
        if (cachedUser?.email) {
          setFormData({
            name: cachedUser.name || '',
            email: cachedUser.email,
            phone: cachedUser.phone || '',
            rollNumber: cachedUser.rollNumber || '',
          });
        }

        const remoteUser = await authService.getCurrentUser();
        if (isMounted && remoteUser) {
          const normalized = {
            name: remoteUser.name || '',
            email: remoteUser.email || cachedUser?.email || '',
            phone: remoteUser.phone || '',
            rollNumber: remoteUser.rollNumber || '',
          };
          setFormData(normalized);
          localStorage.setItem('user', JSON.stringify(remoteUser));
        }
      } catch (err) {
        console.error('Failed to load profile details:', err);
        if (isMounted) {
          setError(err.response?.data?.message || 'Unable to load profile details.');
        }
      } finally {
        if (isMounted) {
          setInitializing(false);
        }
      }
    };

    hydrateProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
    setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updatedUser = await authService.updateProfile(formData);
      const cachedUser = JSON.parse(localStorage.getItem('user') || '{}');
      const nextUser = { ...cachedUser, ...updatedUser };
      localStorage.setItem('user', JSON.stringify(nextUser));
      setFormData({
        name: nextUser.name || '',
        email: nextUser.email || '',
        phone: nextUser.phone || '',
        rollNumber: nextUser.rollNumber || '',
      });
      setSuccessMessage('Profile updated successfully.');
      setError('');
      navigate('/profile', { state: { message: 'Profile updated successfully!' } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
      setSuccessMessage('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-6">Edit Profile</h1>

        <Card className="p-8">
          {initializing && (
            <div className="mb-6 text-gray-400">Loading profile details...</div>
          )}
          {error && (
            <div className="mb-6 p-4 bg-red-900 border border-red-200 rounded-lg text-red-300">
              {error}
            </div>
          )}
          {successMessage && (
            <div className="mb-6 p-4 bg-green-900 border border-green-300 rounded-lg text-green-200">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-200 mb-2 uppercase tracking-wide">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-700 rounded-lg bg-gray-900/60 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-200 mb-2 uppercase tracking-wide">Email (Read-only)</label>
              <input
                type="email"
                value={formData.email}
                disabled
                className="w-full px-4 py-3 border border-gray-700 rounded-lg bg-gray-800/80 text-gray-300 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-200 mb-2 uppercase tracking-wide">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 border border-gray-700 rounded-lg bg-gray-900/60 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-200 mb-2 uppercase tracking-wide">Roll Number</label>
              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="Enter your roll number"
                className="w-full px-4 py-3 border border-gray-700 rounded-lg bg-gray-900/60 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-400 transition"
              />
            </div>

            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-500 font-semibold"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg hover:bg-gray-300 transition font-semibold"
              >
                Cancel
              </button>
            </div>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
}
