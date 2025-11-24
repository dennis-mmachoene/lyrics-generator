import apiService from './api.service';
import { ENDPOINTS } from '../config/api.config';

class LyricsService {
  async generate(data) {
    try {
      const response = await apiService.post(ENDPOINTS.LYRICS.GENERATE, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new LyricsService();