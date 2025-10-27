import React, { Component, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiFilter, FiPlus } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import SearchBar from '../../components/SearchBar';
import Loader from '../../components/Loader';
import eventService from '../../api/eventService';

function EventsList() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [fadeIn, setFadeIn] = useState(false);
  const [userRole, setUserRole] = useState('student');

  useEffect(() => {
    fetchEvents();
    setFadeIn(true);
    // Get user role from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserRole(user.role || 'student');
  }, []);

  useEffect(() => {
    const filtered = events.filter((event) =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEvents(filtered);
  }, [searchTerm, events]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventService.getAllEvents();
      // Handle both array and paginated response formats
      const eventData = response.data.events || response.data || [];
      console.log('Raw events data:', eventData);
      setEvents(eventData.map(event => ({
        ...event,
        _id: event._id || event.id, // Handle both _id and id
        attendees: event.registered || event.attendees || 0
      })));
    } catch (error) {
      console.error('Error fetching events:', error);
      // Show user-friendly error message
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen message="Loading events..." />;

  return (
    <MainLayout>
      <style>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-40px);
            filter: blur(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }
        .slide-down { animation: slideInDown 0.7s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .event-card { animation: slideInUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .event-card:nth-child(2) { animation: slideInUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both; }
        .event-card:nth-child(3) { animation: slideInUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both; }
        .event-card:nth-child(4) { animation: slideInUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both; }
        .event-card:nth-child(5) { animation: slideInUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s both; }
        .event-card:nth-child(6) { animation: slideInUp 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s both; }
      `}</style>
      <div className="space-y-6">
        {/* Header */}
        <div className={`flex justify-between items-center slide-down ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <h1 className="text-3xl font-bold text-white">Events</h1>
          {(userRole === 'faculty' || userRole === 'admin') && (
            <Link
              to="/events/add"
              className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <FiPlus size={20} />
              <span>Create Event</span>
            </Link>
          )}
        </div>

        {/* Search and Filter */}
        <Card className="p-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                onClear={() => setSearchTerm('')}
                placeholder="Search events..."
              />
            </div>
            <button className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-700 transition flex items-center space-x-2 text-gray-300">
              <FiFilter size={20} />
              <span>Filter</span>
            </button>
          </div>
        </Card>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            const imageUrl = event.imageUrl
              ? event.imageUrl.startsWith('http')
                ? event.imageUrl
                : `http://localhost:5000${event.imageUrl.startsWith('/') ? event.imageUrl : '/' + event.imageUrl}`
              : 'https://via.placeholder.com/300x200';
            
            console.log('Event:', event.title, 'Original imageUrl:', event.imageUrl, 'Constructed URL:', imageUrl);
            
            return (
              <Link key={event._id} to={`/events/${event._id}`}>
                <Card className="event-card h-full overflow-hidden hover:shadow-2xl transition-all duration-400 hover:-translate-y-2" animated={true}>
                  <img
                    src={imageUrl}
                    alt={event.title}
                    className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { 
                      console.error('Image failed to load:', imageUrl);
                      e.target.src = 'https://via.placeholder.com/300x200'; 
                    }}
                  />
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-white truncate">{event.title}</h3>
                    <p className="text-gray-400 text-sm mt-1 line-clamp-2">{event.description}</p>
                    <div className="mt-3 space-y-1 text-sm text-gray-500">
                      <p>📅 {new Date(event.date).toLocaleDateString()}</p>
                      <p>📍 {event.location}</p>
                      <p>👥 {event.attendees || 0} attendees</p>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No events found</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

// Error Boundary Component
class EventsErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('EventsList Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <MainLayout>
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Something went wrong</h2>
            <p className="text-gray-400 mb-4">We're having trouble loading the events.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Try Again
            </button>
          </div>
        </MainLayout>
      );
    }

    return this.props.children;
  }
}

// Wrap the component with error boundary
export default function EventsListWithErrorBoundary() {
  return (
    <EventsErrorBoundary>
      <EventsList />
    </EventsErrorBoundary>
  );
}
