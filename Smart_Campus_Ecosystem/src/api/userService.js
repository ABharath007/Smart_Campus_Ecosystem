import axios from './axiosConfig';

const userService = {
  getAllUsers: () => axios.get('/users'),
  updateUser: (userId, payload) => axios.put(`/users/${userId}`, payload),
  deleteUser: (userId) => axios.delete(`/users/${userId}`),
};

export default userService;
