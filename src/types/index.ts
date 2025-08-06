export interface User {
  wa_id: string;
  name: string;
  lastMessage?: string;
  timestamp?: string;
  unreadCount?: number;
}

export interface Message {
  id: string;
  wa_id: string;
  name: string;
  message: string;
  timestamp: string;
  type: 'sent' | 'received';
  status?: 'sent' | 'delivered' | 'read';
  message_id?: string;
  meta_msg_id?: string;
}

export interface ApiMessage {
  type: string;
  wa_id: string;
  name: string;
  message: string;
  timestamp: string;
  message_id: string;
  meta_msg_id: string;
}

export interface SendMessageRequest {
  wa_id: string;
  name: string;
  message: string;
}