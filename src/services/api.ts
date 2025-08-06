import axios from 'axios';
import { User, Message, SendMessageRequest, ApiMessage } from '../types';

const API_BASE_URL = 'https://whatsapp-clone-8rsa.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    if (error.code === 'ECONNREFUSED') {
      throw new Error('Unable to connect to server. Please ensure the backend is running on port 5000.');
    }
    throw error;
  }
);

export const apiService = {
  async getUsers(): Promise<User[]> {
    try {
      const response = await api.get<User[]>('/api/webhook/users');
      
      if (!Array.isArray(response.data)) {
        console.warn('Invalid API response format: users data is not an array');
        return [];
      }
      
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw new Error('Failed to load conversations');
    }
  },

  async getMessages(waId: string): Promise<Message[]> {
    try {
      const response = await api.get<ApiMessage[]>(`/api/webhook/${waId}`);
      
      if (!Array.isArray(response.data)) {
        console.warn('Invalid API response format: messages data is not an array');
        return [];
      }
      
      // Transform API messages to our Message interface
      return response.data.map((msg) => ({
        id: msg.message_id || `${msg.wa_id}-${Date.now()}`,
        wa_id: msg.wa_id,
        name: msg.name,
        message: msg.message,
        timestamp: msg.timestamp,
        type: 'received' as const,
        status: 'delivered',
        message_id: msg.message_id,
        meta_msg_id: msg.meta_msg_id,
      }));
    } catch (error) {
      console.error('Error fetching messages:', error);
      throw new Error('Failed to load messages');
    }
  },

  async sendMessage(messageData: SendMessageRequest): Promise<void> {
    try {
      await api.post('/api/webhook/send', messageData);
    } catch (error) {
      console.error('Error sending message:', error);
      throw new Error('Failed to send message');
    }
  },
};

export default api;