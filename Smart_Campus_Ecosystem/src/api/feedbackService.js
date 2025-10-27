import axios from './axiosConfig';

const feedbackService = {
  submitFeedback: (feedbackData) =>
    axios.post('/feedback', feedbackData),

  getAllFeedback: (filters = {}) =>
    axios.get('/feedback', { params: filters }),

  deleteFeedback: (feedbackId) =>
    axios.delete(`/feedback/${feedbackId}`),
};

export default feedbackService;
