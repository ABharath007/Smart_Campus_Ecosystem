import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiShare2, FiMapPin, FiCalendar, FiClock, FiUsers } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import eventService from '../../api/eventService';

export default function EventDetails() {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    fetchEvent();
  }, [eventId]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await eventService.getEventById(eventId);
      setEvent(response.data);
      setIsRegistered(response.data.isRegistered || false);
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    try {
      await eventService.registerEvent(eventId);
      setIsRegistered(true);
      fetchEvent();
    } catch (error) {
      console.error('Error registering for event:', error);
    }
  };

  if (loading) return <Loader fullScreen message="Loading event..." />;
  if (!event) return <div className="text-center py-12">Event not found</div>;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <button
          onClick={() => navigate('/events')}
          className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition"
        >
          <FiArrowLeft size={20} />
          <span>Back to Events</span>
        </button>

        {/* Event Details */}
        <Card className="overflow-hidden">
          <img
            src={
              event.imageUrl
                ? event.imageUrl.startsWith('http')
                  ? event.imageUrl
                  : `http://localhost:5000${event.imageUrl.startsWith('/') ? event.imageUrl : '/' + event.imageUrl}`
                : 'https://via.placeholder.com/800x400'
            }
            alt={event.title}
            className="w-full h-96 object-cover"
            onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400'; }}
          />
          <div className="p-8">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-4xl font-bold text-white">{event.title}</h1>
              <button className="p-2 text-gray-400 hover:text-blue-400 transition">
                <FiShare2 size={24} />
              </button>
            </div>

            <p className="text-gray-400 text-lg mb-6">{event.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3 text-gray-300">
                <FiCalendar className="text-blue-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Date</p>
                  <p className="font-semibold">{new Date(event.date).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <FiClock className="text-blue-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Time</p>
                  <p className="font-semibold">{event.time}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <FiMapPin className="text-blue-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-semibold">{event.location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <FiUsers className="text-blue-400" size={20} />
                <div>
                  <p className="text-sm text-gray-500">Attendees</p>
                  <p className="font-semibold">{event.attendees || 0}</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleRegister}
              disabled={isRegistered}
              className={`px-6 py-3 rounded-lg font-semibold transition ${
                isRegistered
                  ? 'bg-green-600 text-white cursor-default'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isRegistered ? '✓ Registered' : 'Register Now'}
            </button>
          </div>
        </Card>

        {/* Additional Info */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Event Details</h2>
          <div className="prose max-w-none">
            <p className="text-gray-300 whitespace-pre-wrap">{event.fullDescription || event.description}</p>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
