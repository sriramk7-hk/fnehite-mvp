import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNetInfo } from '@react-native-community/netinfo';
import SystemMessage from '@/components/system-message';

type NetworkContextType = {
  isConnected: boolean;
};

const NetworkContext = createContext<NetworkContextType | undefined>(undefined);

export const useNetwork = () => {
  const context = useContext(NetworkContext);
  if (!context) {
    throw new Error('useNetwork must be used within a NetworkProvider');
  }
  return context;
};

export const NetworkProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const netInfo = useNetInfo();
  const [showBanner, setShowBanner] = useState<boolean>(false);
  const isConnected = netInfo.isConnected ?? true;

  useEffect(() => {
    setShowBanner(!isConnected);
  }, [isConnected]);

  return (
    <NetworkContext.Provider value={{ isConnected }}>
      {showBanner && (
        <SystemMessage type="error" message="No internet connection!" persistent={true} position='slide-down' />
      )}
      {children}
    </NetworkContext.Provider>
  );
};