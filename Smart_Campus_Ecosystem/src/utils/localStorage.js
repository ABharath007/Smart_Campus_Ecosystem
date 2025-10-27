export const localStorageHelper = {
  setToken: (token) => localStorage.setItem('authToken', token),
  getToken: () => localStorage.getItem('authToken'),
  removeToken: () => localStorage.removeItem('authToken'),

  setUser: (user) => localStorage.setItem('user', JSON.stringify(user)),
  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem('user') || '{}');
    } catch {
      return {};
    }
  },
  removeUser: () => localStorage.removeItem('user'),

  setTheme: (theme) => localStorage.setItem('theme', theme),
  getTheme: () => localStorage.getItem('theme') || 'light',

  isLoggedIn: () => !!localStorage.getItem('authToken'),

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  clear: () => localStorage.clear(),
};

export default localStorageHelper;
