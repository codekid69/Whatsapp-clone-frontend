import React, { useState, useCallback } from 'react';
import ConversationList from './components/ConversationList';
import ChatWindow from './components/ChatWindow';
import { useConversations } from './hooks/useConversations';
import { useMessages } from './hooks/useMessages';
import { User } from './types';

function App() {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showChat, setShowChat] = useState(false);
  
  // API hooks
  const { users, loading: usersLoading, error: usersError, refetch: refetchUsers } = useConversations();
  const { messages, loading: messagesLoading, error: messagesError, sending, sendMessage } = useMessages(selectedUser?.wa_id || null);

  const handleSelectUser = useCallback((user: User) => {
    setSelectedUser(user);
    setShowChat(true);
  }, []);

  const handleSendMessage = useCallback(async (messageText: string) => {
    if (!selectedUser) return;

    await sendMessage({
      wa_id: selectedUser.wa_id,
      name: selectedUser.name,
      message: messageText,
    });
  }, [selectedUser, sendMessage]);

  const handleBack = useCallback(() => {
    setShowChat(false);
    setSelectedUser(null);
  }, []);

  return (
    <div className="h-screen flex bg-gray-100">
      {/* Desktop Layout */}
      <div className="hidden lg:flex w-full">
        <ConversationList
          users={users}
          selectedUser={selectedUser}
          onSelectUser={handleSelectUser}
          loading={usersLoading}
          error={usersError}
          onRetry={refetchUsers}
        />
        <ChatWindow
          selectedUser={selectedUser}
          messages={messages}
          onSendMessage={handleSendMessage}
          loading={messagesLoading}
          sending={sending}
          error={messagesError}
        />
      </div>

      {/* Mobile Layout */}
      <div className="lg:hidden w-full flex">
        {!showChat ? (
          <ConversationList
            users={users}
            selectedUser={selectedUser}
            onSelectUser={handleSelectUser}
            loading={usersLoading}
            error={usersError}
            onRetry={refetchUsers}
          />
        ) : (
          <ChatWindow
            selectedUser={selectedUser}
            messages={messages}
            onSendMessage={handleSendMessage}
            loading={messagesLoading}
            sending={sending}
            error={messagesError}
            onBack={handleBack}
            showBackButton={true}
          />
        )}
      </div>

      {/* Error Toast */}
      {(usersError || messagesError) && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 max-w-sm">
          <p className="text-sm">{usersError || messagesError}</p>
        </div>
      )}
    </div>
  );
}

export default App;