import React, { useState } from 'react';
import { Search, MessageCircle, Users } from 'lucide-react';
import { User } from '../types';

interface ConversationListProps {
  users: User[];
  selectedUser: User | null;
  onSelectUser: (user: User) => void;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const ConversationItem: React.FC<{
  user: User;
  isActive: boolean;
  onClick: (user: User) => void;
}> = ({ user, isActive, onClick }) => {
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
      className={`flex items-center px-4 py-3 cursor-pointer transition-all duration-200 border-l-4 hover:bg-gray-50 ${
        isActive
          ? 'bg-green-50 border-green-500 shadow-sm'
          : 'bg-white border-transparent'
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

const LoadingSkeleton: React.FC = () => (
  <div className="animate-pulse">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="flex items-center px-4 py-3">
        <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
        <div className="ml-4 flex-1">
          <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
          <div className="h-3 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
    ))}
  </div>
);

const ConversationList: React.FC<ConversationListProps> = ({
  users,
  selectedUser,
  onSelectUser,
  loading,
  error,
  onRetry
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full lg:w-80 xl:w-96 bg-white border-r border-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="bg-green-500 text-white p-4 shadow-sm">
        <div className="flex items-center space-x-3">
          <MessageCircle className="w-8 h-8" />
          <h1 className="text-xl font-semibold">WhatsApp</h1>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 bg-gray-50 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <LoadingSkeleton />
        ) : error ? (
          <div className="p-4 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 mb-3">{error}</p>
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-4 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">
              {searchQuery ? 'No conversations found' : 'No conversations yet'}
            </p>
          </div>
        ) : (
          <div>
            {filteredUsers.map((user) => (
              <ConversationItem
                key={user.wa_id}
                user={user}
                isActive={selectedUser?.wa_id === user.wa_id}
                onClick={onSelectUser}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationList;