import React from 'react';
import { User } from '../types';

interface ConversationItemProps {
  user: User;
  isActive: boolean;
  onClick: (user: User) => void;
}

const ConversationItem: React.FC<ConversationItemProps> = ({
  user,
  isActive,
  onClick,
}) => {
  const formatTime = (timestamp?: string) => {
    if (!timestamp) return '';
    
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) {
      return `${minutes}m`;
    } else if (hours < 24) {
      return `${hours}h`;
    } else if (days < 7) {
      return `${days}d`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div
      onClick={() => onClick(user)}
      className={`flex items-center px-4 py-3 cursor-pointer transition-all duration-200 border-l-4 ${
        isActive
          ? 'bg-green-50 border-green-500 shadow-sm'
          : 'bg-white border-transparent hover:bg-gray-50'
      }`}
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-semibold text-lg shadow-sm">
        {user.name.charAt(0).toUpperCase()}
      </div>
      
      <div className="ml-4 flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-gray-900 truncate">
            {user.name}
          </h3>
          {user.timestamp && (
            <span className="text-xs text-gray-500 ml-2">
              {formatTime(user.timestamp)}
            </span>
          )}
        </div>
        
        {user.lastMessage && (
          <p className="text-sm text-gray-600 truncate mt-1">
            {user.lastMessage}
          </p>
        )}
      </div>
      
      {user.unreadCount && user.unreadCount > 0 && (
        <div className="ml-2 bg-green-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
          {user.unreadCount > 9 ? '9+' : user.unreadCount}
        </div>
      )}
    </div>
  );
};

export default ConversationItem;