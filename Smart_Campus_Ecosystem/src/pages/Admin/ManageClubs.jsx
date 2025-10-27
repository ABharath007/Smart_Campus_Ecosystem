import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiCheckCircle, FiXCircle, FiArrowRight } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import clubService from '../../api/clubService';

export default function ManageClubs() {
  const navigate = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchClubs = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await clubService.getAllClubs();
      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.clubs ?? [];
      setClubs(data);
    } catch (err) {
      console.error('Failed to load clubs:', err);
      const message = err.response?.data?.message || 'Unable to load clubs right now.';
      setError(message);
      setClubs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchClubs();
  }, [fetchClubs]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this club?')) return;
    try {
      await clubService.deleteClub(id);
      setClubs(prev => prev.filter(club => club.id !== id && club._id !== id));
      setError('');
    } catch (err) {
      console.error('Failed to delete club:', err);
      const message = err.response?.data?.message || 'Unable to delete club.';
      setError(message);
    }
  };

  const formatCreatedDate = (createdAt) => {
    if (!createdAt) return '—';
    try {
      return new Date(createdAt).toISOString().split('T')[0];
    } catch (err) {
      return '—';
    }
  };

  const stats = useMemo(() => {
    return {
      total: clubs.length,
      active: clubs.filter(c => c.isActive !== false).length,
    };
  }, [clubs]);


  const getStatusColor = (status) => {
    switch (status) {
      case 'approved':
        return 'bg-green-900 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-700 text-gray-800';
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Manage Clubs</h1>
            <p className="text-gray-400 mt-1">Review and manage campus clubs</p>
          </div>
          <Link
            to="/clubs"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <span>View All Clubs</span>
            <FiArrowRight size={18} />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Total Clubs</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.total}</p>
          </Card>
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Active</p>
            <p className="text-3xl font-bold text-green-400 mt-2">{stats.active}</p>
          </Card>
        </div>

        {/* Clubs Table */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            {error && (
              <div className="px-6 py-4 bg-red-900 text-red-200 border-b border-red-700">
                {error}
              </div>
            )}
            <table className="w-full">
              <thead className="bg-gray-700 border-b border-gray-600">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Club Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Description</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Members</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Created By</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Created</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {loading && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400 text-sm">
                      Loading clubs...
                    </td>
                  </tr>
                )}
                {!loading && !clubs.length && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400 text-sm">
                      No clubs found yet.
                    </td>
                  </tr>
                )}
                {!loading && clubs.map((club) => (
                  <tr key={club.id || club._id} className="hover:bg-gray-700 transition border-b border-gray-600">
                    <td className="px-6 py-4">
                      <Link
                        to={`/clubs/${club.id || club._id}`}
                        className="font-semibold text-blue-400 hover:text-blue-300 transition"
                      >
                        {club.name}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-200">{club.description}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-100">{club.memberCount || (club.members ? club.members.length : 0)}</td>
                    <td className="px-6 py-4 text-sm text-gray-200">{club.creator?.name || '—'}</td>
                    <td className="px-6 py-4 text-sm text-gray-200">{formatCreatedDate(club.createdAt)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <Link
                          to={`/clubs/${club.id || club._id}`}
                          className="p-2 text-blue-600 hover:bg-blue-900 rounded transition"
                          title="View"
                        >
                          <FiEdit2 size={18} />
                        </Link>
                        <button
                          onClick={() => handleDelete(club.id || club._id)}
                          className="p-2 text-red-600 hover:bg-red-900 rounded transition"
                          title="Delete"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Info Box */}
        <Card className="bg-blue-900 border-l-4 border-blue-500 p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> All links to clubs pages are protected by authentication. 
            If you click any club link while not logged in, you'll be automatically redirected to the login page.
          </p>
        </Card>
      </div>
    </MainLayout>
  );
}
