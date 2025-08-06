import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../utils/api';
import { User, Message, SendMessageRequest } from '../types';

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const userData = await apiService.getUsers();
      setUsers(userData);
    } catch (err) {
      setError('Failed to load conversations');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { users, loading, error, refetch: fetchUsers };
};

export const useMessages = (waId: string | null) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = useCallback(async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      const messageData = await apiService.getMessages(userId);
      setMessages(messageData);
    } catch (err) {
      setError('Failed to load messages');
      console.error('Error fetching messages:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (waId) {
      fetchMessages(waId);
    } else {
      setMessages([]);
    }
  }, [waId, fetchMessages]);

  return { messages, loading, error, refetch: () => waId && fetchMessages(waId) };
};

export const useSendMessage = () => {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (messageData: SendMessageRequest) => {
    try {
      setSending(true);
      setError(null);
      await apiService.sendMessage(messageData);
      return true;
    } catch (err) {
      setError('Failed to send message');
      console.error('Error sending message:', err);
      return false;
    } finally {
      setSending(false);
    }
  }, []);

  return { sendMessage, sending, error };
};