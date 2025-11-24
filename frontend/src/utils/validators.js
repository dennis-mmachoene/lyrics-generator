export const validators = {
  email: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  password: (password) => {
    if (!password || password.length < 6) {
      return { isValid: false, message: 'Password must be at least 6 characters' };
    }
    return { isValid: true };
  },

  name: (name) => {
    if (!name || name.trim().length < 2) {
      return { isValid: false, message: 'Name must be at least 2 characters' };
    }
    if (name.length > 50) {
      return { isValid: false, message: 'Name cannot exceed 50 characters' };
    }
    return { isValid: true };
  },

  prompt: (prompt) => {
    if (!prompt || prompt.trim().length === 0) {
      return { isValid: false, message: 'Prompt is required' };
    }
    if (prompt.length > 1000) {
      return { isValid: false, message: 'Prompt cannot exceed 1000 characters' };
    }
    return { isValid: true };
  },
};