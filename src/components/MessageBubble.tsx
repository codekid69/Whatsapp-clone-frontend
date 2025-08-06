import React from 'react';
import { Message } from '../types';
import { Check, CheckCheck } from 'lucide-react';

interface MessageBubbleProps {
  message: Message;
  currentUserWaId?: string;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ 
  message, 
  currentUserWaId 
}) => {
  const isOwnMessage = message.wa_id === currentUserWaId || message.type === 'sent';
  
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };

  const getStatusIcon = () => {
    if (!isOwnMessage) return null;
    
    switch (message.status) {
      case 'sent':
        return <Check className="w-4 h-4 text-gray-400" />;
      case 'delivered':
        return <CheckCheck className="w-4 h-4 text-gray-400" />;
      case 'read':
        return <CheckCheck className="w-4 h-4 text-blue-500" />;
      default:
        return <Check className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className={`flex mb-4 ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${isOwnMessage ? 'order-2' : 'order-1'}`}>
        {!isOwnMessage && (
          <div className="text-xs text-gray-600 mb-1 ml-2">
            {message.name}
          </div>
        )}
        
        <div
          className={`px-4 py-2 rounded-2xl shadow-sm transition-all duration-200 ${
            isOwnMessage
              ? 'bg-green-500 text-white rounded-br-md hover:bg-green-600'
              : 'bg-white text-gray-900 rounded-bl-md border border-gray-200 hover:shadow-md'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
            {message.message}
          </p>
          
          <div className={`flex items-center justify-end mt-1 space-x-1 ${
            isOwnMessage ? 'text-green-100' : 'text-gray-500'
          }`}>
            <span className="text-xs">
              {formatTime(message.timestamp)}
            </span>
            {getStatusIcon()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;