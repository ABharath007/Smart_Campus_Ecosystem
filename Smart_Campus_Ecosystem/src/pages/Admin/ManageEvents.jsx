import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiCheckCircle, FiXCircle, FiArrowRight, FiCalendar, FiMapPin } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import eventService from '../../api/eventService';

export default function ManageEvents() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventService.getAllEvents();
      const eventData = response.data.events || response.data || [];
      setEvents(eventData);
    } catch (err) {
      console.error('Error fetching events:', err);
      setError('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await eventService.updateEvent(id, { status: 'approved' });
      fetchEvents(); // Refresh the list
    } catch (err) {
      console.error('Error approving event:', err);
      setError('Failed to approve event');
    }
  };

  const handleReject = async (id) => {
    try {
      await eventService.updateEvent(id, { status: 'rejected' });
      fetchEvents(); // Refresh the list
    } catch (err) {
      console.error('Error rejecting event:', err);
      setError('Failed to reject event');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }
    
    try {
      await eventService.deleteEvent(id);
      setEvents(events.filter(event => event.id !== id && event._id !== id));
    } catch (err) {
      console.error('Error deleting event:', err);
      setError('Failed to delete event');
    }
  };

  const handleNavigateToEvent = (id) => {
    // Navigate to edit page instead
    navigate(`/events/edit/${id}`);
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
      case 'upcoming':
        return 'bg-green-900 text-green-300';
      case 'pending':
        return 'bg-yellow-900 text-yellow-300';
      case 'rejected':
      case 'cancelled':
        return 'bg-red-900 text-red-300';
      case 'ongoing':
        return 'bg-blue-900 text-blue-300';
      case 'completed':
        return 'bg-gray-700 text-gray-300';
      default:
        return 'bg-gray-700 text-gray-300';
    }
  };

  if (loading) return <Loader fullScreen message="Loading events..." />;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Manage Events</h1>
            <p className="text-gray-400 mt-1">Review and moderate campus events</p>
          </div>
          <Link
            to="/events"
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <span>View All Events</span>
            <FiArrowRight size={18} />
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-900 border border-red-700 rounded-lg text-red-200">
            {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Total Events</p>
            <p className="text-3xl font-bold text-white mt-2">{events.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Approved</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {events.filter(e => e.status === 'approved').length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Pending</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">
              {events.filter(e => e.status === 'pending').length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-gray-400 text-sm font-semibold">Total Attendees</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {events.reduce((sum, e) => sum + (e.registered || e.attendees || 0), 0)}
            </p>
          </Card>
        </div>

        {/* Events List */}
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-white">Event Title</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-white">Date & Time</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-white">Location</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-white">Attendees</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-white">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {events.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-gray-400">
                      No events found
                    </td>
                  </tr>
                ) : (
                  events.map((event) => (
                    <tr key={event.id || event._id} className="hover:bg-gray-700 transition border-b border-gray-600">
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleNavigateToEvent(event.id || event._id)}
                          className="font-semibold text-blue-400 hover:text-blue-300 transition cursor-pointer text-left"
                        >
                          {event.title}
                        </button>
                        <p className="text-xs text-gray-300 mt-1">by {event.creator?.name || event.organizer || 'Unknown'}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 text-sm text-gray-200">
                          <FiCalendar size={14} />
                          <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-xs text-gray-300 mt-1">{event.time}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-1 text-sm text-gray-200">
                          <FiMapPin size={14} />
                          <span>{event.location}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-100">{event.registered || event.attendees || 0}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(event.status)}`}>
                          {(event.status || 'upcoming').charAt(0).toUpperCase() + (event.status || 'upcoming').slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          {event.status === 'pending' && (
                            <>
                              <button
                                onClick={() => handleApprove(event.id || event._id)}
                                className="p-2 text-green-400 hover:bg-green-900 rounded transition"
                                title="Approve"
                              >
                                <FiCheckCircle size={18} />
                              </button>
                              <button
                                onClick={() => handleReject(event.id || event._id)}
                                className="p-2 text-red-400 hover:bg-red-900 rounded transition"
                                title="Reject"
                              >
                                <FiXCircle size={18} />
                              </button>
                            </>
                          )}
                          <Link
                            to={`/events/edit/${event.id || event._id}`}
                            className="p-2 text-blue-400 hover:bg-blue-900 rounded transition"
                            title="Edit"
                          >
                            <FiEdit2 size={18} />
                          </Link>
                          <button
                            onClick={() => handleDelete(event.id || event._id)}
                            className="p-2 text-red-400 hover:bg-red-900 rounded transition"
                            title="Delete"
                          >
                            <FiTrash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Info Box */}
        <Card className="bg-blue-900 border-l-4 border-blue-500 p-4">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> All links to event pages are protected by authentication. 
            If you click any event link while not logged in, you'll be automatically redirected to the login page.
          </p>
        </Card>
      </div>
    </MainLayout>
  );
}
