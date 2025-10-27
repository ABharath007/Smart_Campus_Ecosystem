export const CONSTANTS = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  APP_NAME: 'Smart Campus',
  APP_VERSION: '1.0.0',
  TOKEN_KEY: 'authToken',
  USER_KEY: 'user',
  THEME_KEY: 'theme',
  NOTIFICATIONS_REFRESH_INTERVAL: 30000, // 30 seconds
};

export const EVENT_CATEGORIES = [
  'Technical',
  'Cultural',
  'Sports',
  'Academic',
  'Social',
  'Workshop',
];

export const LOST_FOUND_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Documents',
  'Accessories',
  'Keys',
  'Other',
];

export const FEEDBACK_CATEGORIES = [
  'Bug Report',
  'Feature Request',
  'Improvement',
  'General Feedback',
];

export const USER_ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
  STAFF: 'staff',
};
