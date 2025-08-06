import { useState, useEffect, useCallback } from 'react';
import { apiService } from '../services/api';
import { Message, SendMessageRequest } from '../types';

export const useMessages = (waId: string | null) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const fetchMessages = useCallback(async (userId: string) => {
    try {
      setLoading(true);
      setError(null);
      const messageData = await apiService.getMessages(userId);
      setMessages(messageData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load messages');
      console.error('Error fetching messages:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const sendMessage = useCallback(async (messageData: SendMessageRequest) => {
    try {
      setSending(true);
      setError(null);
      
      // Optimistic update - add message immediately
      const optimisticMessage: Message = {
        id: `temp-${Date.now()}`,
        wa_id: messageData.wa_id,
        name: 'You',
        message: messageData.message,
        timestamp: new Date().toISOString(),
        type: 'sent',
        status: 'sent',
      };
      
      setMessages(prev => [...prev, optimisticMessage]);
      
      // Send to API
      await apiService.sendMessage(messageData);
      
      // Update status to delivered
      setMessages(prev => 
        prev.map(msg => 
          msg.id === optimisticMessage.id 
            ? { ...msg, status: 'delivered' as const }
            : msg
        )
      );
      
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send message');
      
      // Remove optimistic message on error
      setMessages(prev => prev.filter(msg => !msg.id.startsWith('temp-')));
      
      return false;
    } finally {
      setSending(false);
    }
  }, []);

  useEffect(() => {
    if (waId) {
      fetchMessages(waId);
    } else {
      setMessages([]);
    }
  }, [waId, fetchMessages]);

  return { 
    messages, 
    loading, 
    error, 
    sending,
    sendMessage,
    refetch: () => waId && fetchMessages(waId) 
  };
};