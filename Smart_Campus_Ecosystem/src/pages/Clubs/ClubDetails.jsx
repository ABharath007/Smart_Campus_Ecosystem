import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import MainLayout from '../../layouts/MainLayout';
import Card from '../../components/Card';
import Loader from '../../components/Loader';
import clubService from '../../api/clubService';

export default function ClubDetails() {
  const { clubId } = useParams();
  const navigate = useNavigate();
  const [club, setClub] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    fetchClubDetails();
  }, [clubId]);

  const fetchClubDetails = async () => {
    try {
      setLoading(true);
      const [clubRes, membersRes] = await Promise.all([
        clubService.getClubById(clubId),
        clubService.getClubMembers(clubId),
      ]);
      setClub(clubRes.data);
      setMembers(membersRes.data || []);
      setIsMember(clubRes.data.isMember || false);
    } catch (error) {
      console.error('Error fetching club details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinLeave = async () => {
    try {
      if (isMember) {
        await clubService.leaveClub(clubId);
      } else {
        await clubService.joinClub(clubId);
      }
      setIsMember(!isMember);
    } catch (error) {
      console.error('Error joining/leaving club:', error);
    }
  };

  if (loading) return <Loader fullScreen message="Loading club..." />;
  if (!club) return <div className="text-center py-12">Club not found</div>;

  return (
    <MainLayout>
      <div className="space-y-6">
        <button
          onClick={() => navigate('/clubs')}
          className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition"
        >
          <FiArrowLeft size={20} />
          <span>Back to Clubs</span>
        </button>

        <Card className="overflow-hidden">
          <div className="h-64 bg-gradient-to-r from-blue-500 to-purple-600" />
          <div className="p-8">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-4xl font-bold text-white">{club.name}</h1>
              <button
                onClick={handleJoinLeave}
                className={`px-6 py-2 rounded-lg font-semibold transition ${
                  isMember
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isMember ? 'Leave Club' : 'Join Club'}
              </button>
            </div>

            <p className="text-gray-400 text-lg mb-6">{club.description}</p>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{club.memberCount || 0}</p>
                <p className="text-gray-400">Members</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{club.eventsCount || 0}</p>
                <p className="text-gray-400">Events</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">{club.postCount || 0}</p>
                <p className="text-gray-400">Posts</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Members</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {members.slice(0, 6).map((member) => (
              <div key={member._id} className="flex items-center space-x-4 p-4 border rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                  {member.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-white">{member.name}</p>
                  <p className="text-xs text-gray-500">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
