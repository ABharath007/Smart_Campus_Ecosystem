import React, { useEffect, useState } from 'react';
import { FiCalendar, FiUsers, FiActivity, FiClock, FiMapPin, FiArrowRight, FiStar } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import eventService from '../../api/eventService';
import clubService from '../../api/clubService';

export default function DashboardHome() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    upcomingEvents: 0,
    joinedClubs: 0,
    registeredEvents: 0,
  });
  const [recentEvents, setRecentEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    fetchDashboardData();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserName(user.name || 'User');
    setUserRole(user.role || 'student');
    setFadeIn(true);
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch all events and clubs
      const [eventsRes, clubsRes] = await Promise.all([
        eventService.getAllEvents(),
        clubService.getAllClubs(),
      ]);

      const events = eventsRes.data || [];
      const clubs = clubsRes.data?.clubs || clubsRes.data || [];

      // Filter upcoming events (future dates)
      const now = new Date();
      const upcomingEvents = events.filter(e => new Date(e.date) >= now);

      setRecentEvents(upcomingEvents.slice(0, 5));
      setStats({
        upcomingEvents: upcomingEvents.length,
        joinedClubs: clubs.length,
        registeredEvents: events.filter((e) => e.isRegistered)?.length || 0,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set empty data on error
      setRecentEvents([]);
      setStats({
        upcomingEvents: 0,
        joinedClubs: 0,
        registeredEvents: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader fullScreen message="Loading dashboard..." />;

  return (
    <MainLayout>
      <style>{`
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
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(10px);
            filter: blur(3px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: blur(0);
          }
        }
        @keyframes elasticSlideUp {
          0% {
            opacity: 0;
            transform: translateY(30px) scaleY(0.9);
          }
          60% {
            opacity: 1;
            transform: translateY(-5px) scaleY(1.05);
          }
          80% {
            transform: translateY(2px) scaleY(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scaleY(1);
          }
        }
        .slide-down { animation: slideInDown 0.7s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .stat-card { animation: fadeInScale 0.7s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .stat-card:nth-child(2) { animation: fadeInScale 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both; }
        .stat-card:nth-child(3) { animation: fadeInScale 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both; }
        .event-item { animation: elasticSlideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1); }
        .event-item:nth-child(2) { animation: elasticSlideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.1s both; }
        .event-item:nth-child(3) { animation: elasticSlideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s both; }
        .event-item:nth-child(4) { animation: elasticSlideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s both; }
        .event-item:nth-child(5) { animation: elasticSlideUp 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s both; }
        .group:hover .group-hover-lift {
          transform: translateY(-4px);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
        }
      `}</style>
      <div className="space-y-8">
        {/* Welcome Header with Gradient */}
        <div className={`bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 text-white rounded-2xl p-8 shadow-xl overflow-hidden relative slide-down transition-all duration-1000 ${fadeIn ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -mr-20 -mt-20"></div>
          <div className="relative z-10">
            <p className="text-blue-100 font-semibold mb-1">Welcome back!</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{userName} 👋</h1>
            <p className="text-blue-100 text-lg">Stay connected with events, clubs, and your campus community</p>
          </div>
        </div>

        {/* Stats Cards with Better Design */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Upcoming Events Card */}
          <div 
            onClick={() => navigate('/events')}
            className="stat-card bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-400 p-6 border border-gray-700 group cursor-pointer hover:border-blue-500 transform hover:-translate-y-2">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-400 group-hover-lift">
                <FiCalendar className="text-white" size={28} />
              </div>
              <span className="text-xs font-bold text-blue-300 bg-blue-900 bg-opacity-50 px-3 py-1 rounded-full">This Month</span>
            </div>
            <p className="text-gray-400 text-sm font-semibold mb-1">Upcoming Events</p>
            <p className="text-4xl font-bold text-white mb-2">{stats.upcomingEvents}</p>
            <p className="text-xs text-gray-500">Events happening soon</p>
          </div>

          {/* Joined Clubs Card */}
          <div 
            onClick={() => navigate('/clubs')}
            className="stat-card bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-400 p-6 border border-gray-700 group cursor-pointer hover:border-purple-500 transform hover:-translate-y-2">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-400 group-hover-lift">
                <FiUsers className="text-white" size={28} />
              </div>
              <span className="text-xs font-bold text-purple-300 bg-purple-900 bg-opacity-50 px-3 py-1 rounded-full">Active</span>
            </div>
            <p className="text-gray-400 text-sm font-semibold mb-1">Joined Clubs</p>
            <p className="text-4xl font-bold text-white mb-2">{stats.joinedClubs}</p>
            <p className="text-xs text-gray-500">Organizations you're part of</p>
          </div>

          {/* Registered Events Card */}
          <div 
            onClick={() => navigate('/events')}
            className="stat-card bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all duration-400 p-6 border border-gray-700 group cursor-pointer hover:border-green-500 transform hover:-translate-y-2">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-green-500 to-green-600 p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-400 group-hover-lift">
                <FiActivity className="text-white" size={28} />
              </div>
              <span className="text-xs font-bold text-green-300 bg-green-900 bg-opacity-50 px-3 py-1 rounded-full">Attended</span>
            </div>
            <p className="text-gray-400 text-sm font-semibold mb-1">Registered Events</p>
            <p className="text-4xl font-bold text-white mb-2">{stats.registeredEvents}</p>
            <p className="text-xs text-gray-500">Events you've joined</p>
          </div>
        </div>

        {/* Upcoming Events Section */}
        <div className="bg-gray-800 rounded-2xl shadow-md border border-gray-700 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FiCalendar className="text-white" size={28} />
                <h2 className="text-2xl font-bold text-white">Upcoming Events</h2>
              </div>
              <button 
                onClick={() => navigate('/events')}
                className="flex items-center space-x-2 bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition">
                <span>View All</span>
                <FiArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="p-8">
            {recentEvents.length > 0 ? (
              <div className="space-y-4">
                {recentEvents.map((event, index) => (
                  <div
                    key={event._id || event.id}
                    onClick={() => navigate(`/events/${event._id || event.id}`)}
                    className="event-item group border-l-4 border-blue-500 bg-gradient-to-r from-gray-700 to-gray-800 rounded-xl p-6 hover:shadow-lg transition-all duration-400 cursor-pointer hover:border-blue-400 transform hover:-translate-y-2 hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-800"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="flex items-center justify-center w-8 h-8 bg-blue-9000 text-white rounded-full font-bold text-sm">
                            {index + 1}
                          </div>
                          <h3 className="font-bold text-lg text-white group-hover:text-blue-300 transition">{event.title}</h3>
                        </div>
                        <p className="text-gray-400 text-sm mt-1 ml-11">{event.description}</p>
                      </div>
                      {event.isRegistered && (
                        <div className="flex items-center space-x-1 bg-green-900 bg-opacity-50 text-green-300 px-3 py-1 rounded-full text-xs font-semibold ml-4">
                          <FiStar size={14} />
                          <span>Registered</span>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ml-11 pt-4 border-t border-gray-600">
                      <div className="flex items-center space-x-2 text-gray-400">
                        <FiCalendar size={16} className="text-blue-500" />
                        <span className="text-sm font-medium">{new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-400">
                        <FiClock size={16} className="text-blue-500" />
                        <span className="text-sm font-medium">{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-gray-400">
                        <FiMapPin size={16} className="text-blue-500" />
                        <span className="text-sm font-medium truncate">{event.location}</span>
                      </div>
                    </div>

                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/events/${event._id || event.id}`);
                      }}
                      className="mt-4 ml-11 inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 transition duration-200 shadow-md hover:shadow-lg">
                      <span>Learn More</span>
                      <FiArrowRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <FiCalendar className="mx-auto text-gray-300 mb-4" size={48} />
                <p className="text-gray-500 font-semibold text-lg">No upcoming events yet</p>
                <p className="text-gray-400 text-sm mt-2">Check back soon for new events!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
