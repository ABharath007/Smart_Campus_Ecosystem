import React, { Component, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiFilter } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import SearchBar from '../../components/SearchBar';
import Loader from '../../components/Loader';
import clubService from '../../api/clubService';

function ClubsList() {
  const [clubs, setClubs] = useState([]);
  const [filteredClubs, setFilteredClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [userRole, setUserRole] = useState('student');
  const [joinedClubIds, setJoinedClubIds] = useState(new Set());
  const [joiningClubId, setJoiningClubId] = useState(null);

  useEffect(() => {
    fetchClubs();
    // Get user role from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserRole(user.role || 'student');
  }, []);

  useEffect(() => {
    const filtered = clubs.filter((club) =>
      club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      club.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredClubs(filtered);
  }, [searchTerm, clubs]);

  const fetchClubs = async () => {
    try {
      setLoading(true);
      setError('');
      console.log('Fetching clubs from API...');
      const response = await clubService.getAllClubs();
      console.log('API Response:', response);
      
      // Handle both array and paginated response formats
      let clubData = [];
      if (Array.isArray(response.data)) {
        clubData = response.data;
      } else if (response.data?.clubs && Array.isArray(response.data.clubs)) {
        clubData = response.data.clubs;
      } else if (response.data) {
        clubData = Array.isArray(response.data) ? response.data : [];
      }
      
      console.log('Processed club data:', clubData);
      
      const processedClubs = clubData.map(club => ({
        ...club,
        _id: club._id || club.id,
        memberCount: Array.isArray(club.members) ? club.members.length : (club.memberCount || 0),
        eventsCount: Array.isArray(club.events) ? club.events.length : (club.eventsCount || 0)
      }));
      
      console.log('Final clubs:', processedClubs);
      setClubs(processedClubs);
      
      // Check which clubs the user has joined
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.id) {
        const joined = new Set();
        processedClubs.forEach(club => {
          if (club.members && club.members.some(m => m.id === user.id)) {
            joined.add(club._id || club.id);
          }
        });
        setJoinedClubIds(joined);
      }
    } catch (error) {
      console.error('Error fetching clubs:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        url: error.config?.url,
      });
      setError(error.response?.data?.message || error.message || 'Failed to load clubs. Please check that the backend server is running.');
      setClubs([]);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinClub = async (e, clubId) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (joinedClubIds.has(clubId)) {
      console.log('Already a member of this club');
      return;
    }

    setJoiningClubId(clubId);
    try {
      const response = await clubService.joinClub(clubId);
      console.log('Join club response:', response);
      
      // Update joined clubs set
      setJoinedClubIds(prev => new Set(prev).add(clubId));
      
      // Update the club in the list with new member data
      if (response.data?.club) {
        setClubs(prev => prev.map(c => 
          (c._id === clubId || c.id === clubId) 
            ? {
                ...response.data.club,
                _id: response.data.club._id || response.data.club.id,
                memberCount: response.data.club.members ? response.data.club.members.length : (response.data.club.memberCount || 0)
              }
            : c
        ));
      }
    } catch (err) {
      console.error('Error joining club:', err);
      const message = err.response?.data?.message || 'Failed to join club. Please try again.';
      alert(message);
    } finally {
      setJoiningClubId(null);
    }
  };

  if (loading) return <Loader fullScreen message="Loading clubs..." />;

  if (error) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-red-400 mb-4">Something went wrong</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Try Again
          </button>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white">Clubs</h1>
          {(userRole === 'faculty' || userRole === 'admin') && (
            <Link to="/clubs/create">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center space-x-2">
                <FiPlus size={20} />
                <span>Create Club</span>
              </button>
            </Link>
          )}
        </div>

        <Card className="p-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <SearchBar
                value={searchTerm}
                onChange={setSearchTerm}
                onClear={() => setSearchTerm('')}
                placeholder="Search clubs..."
              />
            </div>
            <button className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-700 transition flex items-center space-x-2 text-gray-300">
              <FiFilter size={20} />
              <span>Filter</span>
            </button>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClubs.map((club) => (
            <Link key={club._id} to={`/clubs/${club._id}`}>
              <Card className="h-full overflow-hidden hover:shadow-xl transition">
                <div className="h-40 bg-gradient-to-r from-blue-500 to-purple-600" />
                <div className="p-4">
                  <h3 className="font-bold text-lg text-white">{club.name}</h3>
                  <p className="text-gray-400 text-sm mt-1 line-clamp-2">{club.description}</p>
                  <div className="mt-3 flex justify-between text-sm text-gray-500">
                    <span>👥 {club.memberCount || 0} members</span>
                    <span>📚 {club.eventsCount || 0} events</span>
                  </div>
                  <button
                    onClick={(e) => handleJoinClub(e, club._id || club.id)}
                    disabled={joiningClubId === (club._id || club.id) || joinedClubIds.has(club._id || club.id)}
                    className={`w-full mt-3 px-3 py-2 rounded-lg transition font-semibold ${
                      joinedClubIds.has(club._id || club.id)
                        ? 'bg-green-600 text-white cursor-default'
                        : 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-500'
                    }`}
                  >
                    {joiningClubId === (club._id || club.id) ? 'Joining...' : joinedClubIds.has(club._id || club.id) ? '✓ Joined' : 'Join Club'}
                  </button>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {filteredClubs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No clubs found</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

// Error Boundary Component
class ClubsErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ClubsList Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <MainLayout>
          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Something went wrong</h2>
            <p className="text-gray-400 mb-4">We're having trouble loading the clubs.</p>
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
export default function ClubsListWithErrorBoundary() {
  return (
    <ClubsErrorBoundary>
      <ClubsList />
    </ClubsErrorBoundary>
  );
}
