const getApiUrl = () => {
  // Environment-based API URL configuration
  if (process.env.NODE_ENV === 'production') {
    return process.env.REACT_APP_API_URL || 'https://api.universalsongwriter.com/api';
  }
  
  if (process.env.NODE_ENV === 'development') {
    return process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
  }
  
  return 'http://localhost:5000/api';
};

export const API_CONFIG = {
  BASE_URL: getApiUrl(),
  TIMEOUT: 30000, // 30 seconds
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
};

export const ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    PROFILE: '/auth/profile',
  },
  LYRICS: {
    GENERATE: '/lyrics/generate',
  },
  HISTORY: {
    GET_ALL: '/history',
    GET_ONE: (id) => `/history/${id}`,
    DELETE: (id) => `/history/${id}`,
    CLEAR_ALL: '/history',
  },
};