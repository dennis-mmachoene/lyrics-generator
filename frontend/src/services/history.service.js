import apiService from './api.service';
import { ENDPOINTS } from '../config/api.config';

class HistoryService {
  async getAll(params = {}) {
    try {
      const response = await apiService.get(ENDPOINTS.HISTORY.GET_ALL, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async getOne(id) {
    try {
      const response = await apiService.get(ENDPOINTS.HISTORY.GET_ONE(id));
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async delete(id) {
    try {
      const response = await apiService.delete(ENDPOINTS.HISTORY.DELETE(id));
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  async clearAll() {
    try {
      const response = await apiService.delete(ENDPOINTS.HISTORY.CLEAR_ALL);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new HistoryService();