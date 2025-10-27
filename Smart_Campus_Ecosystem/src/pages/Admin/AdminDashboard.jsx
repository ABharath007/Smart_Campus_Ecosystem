import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import axios from '../../api/axiosConfig';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    totalClubs: 0,
    totalFeedback: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      // Fetch data from all endpoints
      const [usersRes, eventsRes, clubsRes, feedbackRes] = await Promise.all([
        axios.get('/users').catch(() => ({ data: [] })),
        axios.get('/events').catch(() => ({ data: [] })),
        axios.get('/clubs').catch(() => ({ data: [] })),
        axios.get('/feedback').catch(() => ({ data: [] })),
      ]);

      // Handle different response formats
      const users = Array.isArray(usersRes.data) ? usersRes.data : usersRes.data?.users || [];
      const events = Array.isArray(eventsRes.data) ? eventsRes.data : eventsRes.data?.events || [];
      const clubs = Array.isArray(clubsRes.data) ? clubsRes.data : clubsRes.data?.clubs || [];
      const feedback = Array.isArray(feedbackRes.data) ? feedbackRes.data : feedbackRes.data?.feedback || [];

      setStats({
        totalUsers: users.length,
        totalEvents: events.length,
        totalClubs: clubs.length,
        totalFeedback: feedback.length,
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen message="Loading admin dashboard..." />;

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 text-center">
            <p className="text-4xl font-bold text-blue-400">{stats.totalUsers}</p>
            <p className="text-gray-400 mt-2">Total Users</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-4xl font-bold text-green-400">{stats.totalEvents}</p>
            <p className="text-gray-400 mt-2">Total Events</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-4xl font-bold text-purple-400">{stats.totalClubs}</p>
            <p className="text-gray-400 mt-2">Total Clubs</p>
          </Card>
          <Card className="p-6 text-center">
            <p className="text-4xl font-bold text-orange-400">{stats.totalFeedback}</p>
            <p className="text-gray-400 mt-2">Total Feedback</p>
          </Card>
        </div>

        <Card className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button 
              onClick={() => navigate('/admin/users')}
              className="px-4 py-3 bg-blue-900 bg-opacity-50 text-blue-300 rounded-lg hover:bg-opacity-70 transition font-semibold border border-blue-700 hover:scale-105 transform duration-200">
              Manage Users
            </button>
            <button 
              onClick={() => navigate('/admin/events')}
              className="px-4 py-3 bg-green-900 bg-opacity-50 text-green-300 rounded-lg hover:bg-opacity-70 transition font-semibold border border-green-700 hover:scale-105 transform duration-200">
              Manage Events
            </button>
            <button 
              onClick={() => navigate('/admin/clubs')}
              className="px-4 py-3 bg-purple-900 bg-opacity-50 text-purple-300 rounded-lg hover:bg-opacity-70 transition font-semibold border border-purple-700 hover:scale-105 transform duration-200">
              Manage Clubs
            </button>
            <button 
              onClick={() => navigate('/feedback/list')}
              className="px-4 py-3 bg-orange-900 bg-opacity-50 text-orange-300 rounded-lg hover:bg-opacity-70 transition font-semibold border border-orange-700 hover:scale-105 transform duration-200">
              View Feedback
            </button>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
