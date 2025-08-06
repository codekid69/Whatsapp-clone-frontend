import React, { useState } from 'react';
import { Search, MessageCircle } from 'lucide-react';
import ConversationItem from './ConversationItem';
import { User } from '../types';

interface SidebarProps {
  users: User[];
  selectedUser: User | null;
  onSelectUser: (user: User) => void;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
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

  const LoadingSkeleton = () => (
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
            <p className="text-gray-600 mb-2">{error}</p>
            <button
              onClick={onRetry}
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-4 text-center text-gray-500">
            {searchQuery ? 'No conversations found' : 'No conversations yet'}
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

export default Sidebar;