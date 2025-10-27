import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiShield, FiArrowRight } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import userService from '../../api/userService';

export default function ManageUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const normalizeUsers = (list) =>
    list.map((user) => ({
      ...user,
      id: user.id ?? user._id,
    }));

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await userService.getAllUsers();
      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.users ?? [];
      setUsers(normalizeUsers(data));
    } catch (err) {
      console.error('Failed to load users:', err);
      const message = err.response?.data?.message || 'Unable to load users right now.';
      setError(message);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleNavigateToProfile = (userId) => {
    // This link will be protected by ProtectedRoute
    navigate(`/profile?userId=${userId}`);
  };

  const updateUserLocally = (id, updated) => {
    setUsers((prev) => prev.map((user) => (user.id === id ? { ...user, ...updated } : user)));
  };

  const handleChangeRole = async (id, newRole) => {
    try {
      const { data } = await userService.updateUser(id, { role: newRole });
      const updatedUser = data?.user ? normalizeUsers([data.user])[0] : null;
      if (updatedUser) {
        updateUserLocally(id, updatedUser);
      } else {
        updateUserLocally(id, { role: newRole });
      }
      setError('');
    } catch (err) {
      console.error('Failed to update role:', err);
      const message = err.response?.data?.message || 'Unable to update user role.';
      setError(message);
    }
  };

  const handleToggleActive = async (id, currentActive) => {
    try {
      const { data } = await userService.updateUser(id, { isActive: !currentActive });
      const updatedUser = data?.user ? normalizeUsers([data.user])[0] : null;
      if (updatedUser) {
        updateUserLocally(id, updatedUser);
      } else {
        updateUserLocally(id, { isActive: !currentActive });
      }
      setError('');
    } catch (err) {
      console.error('Failed to update status:', err);
      const message = err.response?.data?.message || 'Unable to update user status.';
      setError(message);
    }
  };

  const handleDeleteUser = async (id) => {
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((user) => user.id !== id));
      setError('');
    } catch (err) {
      console.error('Failed to delete user:', err);
      const message = err.response?.data?.message || 'Unable to delete user.';
      setError(message);
    }
  };

  const getRoleColor = (role) => {
    return role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-900 text-blue-300';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-900 text-green-800';
      case 'inactive':
        return 'bg-yellow-100 text-yellow-800';
      case 'banned':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-700 text-gray-800';
    }
  };

  const formatJoinedDate = (joined) => {
    if (!joined) return '—';
    try {
      return new Date(joined).toISOString().split('T')[0];
    } catch (err) {
      return '—';
    }
  };

  const stats = useMemo(() => {
    if (!users.length) {
      return {
        total: 0,
        active: 0,
        admins: 0,
        banned: 0,
      };
    }

    const derived = users.reduce(
      (acc, user) => {
        const status = user.status ?? (user.isActive ? 'active' : 'inactive');
        const isActive = user.isActive ?? status === 'active';
        const isBanned = status === 'banned' || !isActive;
        return {
          total: acc.total + 1,
          active: acc.active + (isActive ? 1 : 0),
          admins: acc.admins + (user.role === 'admin' ? 1 : 0),
          banned: acc.banned + (isBanned ? 1 : 0),
        };
      },
      { total: 0, active: 0, admins: 0, banned: 0 }
    );

    return derived;
  }, [users]);

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Manage Users</h1>
            <p className="text-gray-400 mt-1">Review and manage user accounts</p>
          </div>
          <Link
            to="/profile"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <span>My Profile</span>
            <FiArrowRight size={18} />
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Total Users</p>
            <p className="text-3xl font-bold text-white mt-2">{stats.total}</p>
          </Card>
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Active</p>
            <p className="text-3xl font-bold text-green-400 mt-2">
              {stats.active}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Admins</p>
            <p className="text-3xl font-bold text-purple-400 mt-2">
              {stats.admins}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Inactive / Banned</p>
            <p className="text-3xl font-bold text-red-400 mt-2">
              {stats.banned}
            </p>
          </Card>
        </div>

        {/* Users Table */}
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
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Role</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Joined</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {loading && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400 text-sm">
                      Loading users...
                    </td>
                  </tr>
                )}
                {!loading && !users.length && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-400 text-sm">
                      No users found yet.
                    </td>
                  </tr>
                )}
                {!loading && users.map((user) => {
                  const status = user.status ?? (user.isActive ? 'active' : 'inactive');
                  return (
                  <tr key={user.id} className="hover:bg-gray-700 transition border-b border-gray-600">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-100">
                      <button
                        onClick={() => handleNavigateToProfile(user.id)}
                        className="hover:text-blue-400 transition cursor-pointer"
                      >
                        {user.name}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-200">{user.email}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleColor(user.role)}`}>
                          {user.role}
                        </span>
                        {user.role !== 'admin' && (
                          <button
                            onClick={() => handleChangeRole(user.id, 'admin')}
                            className="p-1 text-blue-600 hover:bg-blue-900 rounded transition"
                            title="Promote to Admin"
                          >
                            <FiShield size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-200">{formatJoinedDate(user.joined || user.createdAt)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(status)}`}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleNavigateToProfile(user.id)}
                          className="p-2 text-blue-600 hover:bg-blue-900 rounded transition"
                          title="View/Edit"
                        >
                          <FiEdit2 size={18} />
                        </button>
                        <button
                          onClick={() => handleToggleActive(user.id, user.isActive ?? status === 'active')}
                          className={`p-2 rounded transition ${(user.isActive ?? status === 'active') ? 'text-red-600 hover:bg-red-100' : 'text-green-600 hover:bg-green-900'}`}
                          title={(user.isActive ?? status === 'active') ? 'Deactivate user' : 'Re-activate user'}
                        >
                          {(user.isActive ?? status === 'active') ? '✕' : '✓'}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(user.id)}
                          className="p-2 text-red-600 hover:bg-red-100 rounded transition"
                          title="Delete"
                        >
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Info Box */}
        <Card className="bg-blue-900 border-l-4 border-blue-500 p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> All profile links are protected by authentication. 
            When you click on a user name or profile link, if not logged in, you'll be redirected to the login page automatically.
          </p>
        </Card>
      </div>
    </MainLayout>
  );
}
