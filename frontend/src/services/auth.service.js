import apiService from './api.service';
import { ENDPOINTS } from '../config/api.config';

class AuthService {
  async register(userData) {
    try {
      const response = await apiService.post(ENDPOINTS.AUTH.REGISTER, userData);
      if (response.data.token) {
        this.setAuthData(response.data.token, response.data.user);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async login(credentials) {
    try {
      const response = await apiService.post(ENDPOINTS.AUTH.LOGIN, credentials);
      if (response.data.token) {
        this.setAuthData(response.data.token, response.data.user);
      }
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getProfile() {
    try {
      const response = await apiService.get(ENDPOINTS.AUTH.PROFILE);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  setAuthData(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  getAuthData() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    return {
      token,
      user: user ? JSON.parse(user) : null,
    };
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }
}

export default new AuthService();