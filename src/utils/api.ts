import axios from 'axios';
import { User, Message, SendMessageRequest, ApiMessage } from '../types';

const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL || '';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    throw error;
  }
);

export const apiService = {
  async getUsers(): Promise<User[]> {
    const response = await api.get<User[]>('/api/webhook/users');
    
    if (!Array.isArray(response.data)) {
      throw new Error('Invalid API response format: users data is not an array');
    }
    
    return response.data;
  },

  async getMessages(waId: string): Promise<Message[]> {
    const response = await api.get<ApiMessage[]>(`/api/webhook/${waId}`);
    
    if (!Array.isArray(response.data)) {
      throw new Error('Invalid API response format: messages data is not an array');
    }
    
    // Transform API messages to our Message interface
    return response.data.map((msg) => ({
      id: msg.message_id,
      wa_id: msg.wa_id,
      name: msg.name,
      message: msg.message,
      timestamp: msg.timestamp,
      type: 'received' as const,
      status: 'delivered',
      message_id: msg.message_id,
      meta_msg_id: msg.meta_msg_id,
    }));
  },

  async sendMessage(messageData: SendMessageRequest): Promise<void> {
    await api.post('/api/webhook/send', messageData);
  },
};

export default api;