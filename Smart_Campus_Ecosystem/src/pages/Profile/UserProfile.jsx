import React, { useEffect, useState } from 'react';
import { FiEdit2, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import authService from '../../api/authService';

export default function UserProfile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      setUser(userData);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/role-selection', { replace: true });
    // Clear browser history to prevent back navigation
    window.history.pushState(null, '', '/role-selection');
  };

  if (loading) return <div>Loading...</div>;

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">My Profile</h1>
          <button
            onClick={() => navigate('/profile/edit')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
          >
            <FiEdit2 size={20} />
            <span>Edit Profile</span>
          </button>
        </div>

        <Card className="p-8">
          <div className="flex items-start gap-6 mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
              {(user?.name || 'U').charAt(0)}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white">{user?.name}</h2>
              <p className="text-gray-400 mt-1">{user?.email}</p>
              <p className="text-gray-400">{user?.phone}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-400">Roll Number</p>
              <p className="text-lg font-semibold text-white mt-1">{user?.rollNumber || 'N/A'}</p>
            </div>
            <div className="p-4 bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-400">Member Since</p>
              <p className="text-lg font-semibold text-white mt-1">
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <div className="p-4 bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-400">Clubs Joined</p>
              <p className="text-lg font-semibold text-white mt-1">{user?.clubsCount || 0}</p>
            </div>
            <div className="p-4 bg-gray-700 rounded-lg">
              <p className="text-sm text-gray-400">Events Attended</p>
              <p className="text-lg font-semibold text-white mt-1">{user?.eventsCount || 0}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center justify-center space-x-2 font-semibold"
          >
            <FiLogOut size={20} />
            <span>Logout</span>
          </button>
        </Card>
      </div>
    </MainLayout>
  );
}
