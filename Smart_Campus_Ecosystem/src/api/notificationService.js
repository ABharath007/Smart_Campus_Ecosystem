import axios from './axiosConfig';

const notificationService = {
  getNotifications: (filters = {}) =>
    axios.get('/notifications', { params: filters }),

  markAsRead: (notificationId) =>
    axios.put(`/notifications/${notificationId}/read`),

  markAllAsRead: () =>
    axios.put('/notifications/mark-all-read'),

  createNotification: (notificationData) =>
    axios.post('/notifications', notificationData),

  // Helper: compute unread count client-side
  getUnreadCount: async () => {
    const res = await axios.get('/notifications');
    const list = Array.isArray(res.data) ? res.data : [];
    const count = list.reduce((acc, n) => acc + (n.read ? 0 : 1), 0);
    return { data: { count } };
  },
};

export default notificationService;
