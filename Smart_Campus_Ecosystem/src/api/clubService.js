import axios from './axiosConfig';

const clubService = {
  getAllClubs: (filters = {}) =>
    axios.get('/clubs', { params: filters }),

  getClubById: (clubId) =>
    axios.get(`/clubs/${clubId}`),

  createClub: (clubData) =>
    axios.post('/clubs', clubData),

  updateClub: (clubId, clubData) =>
    axios.put(`/clubs/${clubId}`, clubData),

  deleteClub: (clubId) =>
    axios.delete(`/clubs/${clubId}`),

  joinClub: (clubId) =>
    axios.post(`/clubs/${clubId}/join`),

  leaveClub: (clubId) =>
    axios.post(`/clubs/${clubId}/leave`),
};

export default clubService;
