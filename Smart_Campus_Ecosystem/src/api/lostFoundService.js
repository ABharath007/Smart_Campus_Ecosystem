import axios from './axiosConfig';

const lostFoundService = {
  getAllItems: (filters = {}) =>
    axios.get('/lost-found', { params: filters }),

  getItemById: (itemId) =>
    axios.get(`/lost-found/${itemId}`),

  reportLostItem: (itemData) => {
    if (itemData instanceof FormData) {
      // Ensure type is set when caller forgets to append it
      if (!itemData.has('type')) itemData.append('type', 'lost');
      return axios.post('/lost-found', itemData);
    }
    return axios.post('/lost-found', { ...itemData, type: 'lost' });
  },

  reportFoundItem: (itemData) => {
    if (itemData instanceof FormData) {
      if (!itemData.has('type')) itemData.append('type', 'found');
      return axios.post('/lost-found', itemData);
    }
    return axios.post('/lost-found', { ...itemData, type: 'found' });
  },

  updateItem: (itemId, itemData) => axios.put(`/lost-found/${itemId}`, itemData),

  deleteItem: (itemId) =>
    axios.delete(`/lost-found/${itemId}`),
};

export default lostFoundService;
