import axios from './axiosConfig';

const eventService = {
  getAllEvents: (filters = {}) =>
    axios.get('/events', { params: filters }),

  getEventById: (eventId) =>
    axios.get(`/events/${eventId}`),

  createEvent: (eventData) =>
    axios.post('/events', eventData),

  updateEvent: (eventId, eventData) =>
    axios.put(`/events/${eventId}`, eventData),

  deleteEvent: (eventId) =>
    axios.delete(`/events/${eventId}`),

  registerEvent: (eventId) =>
    axios.post(`/events/${eventId}/register`),
};

export default eventService;
