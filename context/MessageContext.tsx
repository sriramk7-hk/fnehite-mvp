import React, { createContext, useContext, useState } from 'react';
import SystemMessage, { SystemMessageProps } from '@/components/system-message';

type MessageContextType = {
  showMessage: (message: SystemMessageProps) => void;
  hideMessage: () => void;
};

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessage must be used within a MessageProvider');
  }
  return context;
};

export const MessageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [message, setMessage] = useState<SystemMessageProps | null>(null);

  const showMessage = (newMessage: SystemMessageProps) => {
    setMessage(newMessage);
    setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  const hideMessage = () => {
    setMessage(null);
  };

  return (
    <MessageContext.Provider value={{ showMessage, hideMessage }}>
      {message && (
        <SystemMessage type={message.type} message={message.message} position='slide-down' />
      )}
      {children}
    </MessageContext.Provider>
  );
};