import React, { createContext, useContext, useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import * as authType from '@/types/auth';
import AuthApi, { userKeys } from '@/api/auth';
import storage from "@/utils/storage";
import authConstants from "@/constants/auth";
import SystemMessage from '@/components/system-message';

const AuthContext = createContext<authType.AuthContextType>({
  user: null,
  login: async () => {},
  logout: () => {},
  isLoading: true,
  isLoggedIn: false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoggingOut, setIsloggingOut] = useState(false);
  const queryClient = useQueryClient();

  const fetchAndSetUser = async () => {
    try {
      const userDetails = await queryClient.fetchQuery({
          queryKey: userKeys.details(),
          queryFn: AuthApi.getUserDetailsByToken,
          staleTime: Infinity
      });

      setUser(userDetails?.user?.userInfo || {});
      return userDetails;
    } catch (error) {
      throw error;
    }
  };

  const login = async () => {
    try {
      await fetchAndSetUser();
    } catch (error) {
      logout(); 
      throw new Error("Login failed to finalize session.");
    }
  };
  
  useEffect(() => {
    const checkSession = async () => {
      try {
        const token = await storage.getItem(authConstants.AUTH_TOKEN); 
        if (token) {
          await fetchAndSetUser(); 
        }
      } catch (error) {
        console.warn('Existing token failed to validate. Clearing session.', error);
        AuthApi.logout(); 
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkSession();
  }, [queryClient]); 

  const logout = async () => {
    setIsloggingOut(true);
    setTimeout(async () => {
      try {
        await AuthApi.logout();
        setUser(null);
        queryClient.removeQueries({ queryKey: userKeys.all });
      } finally {
        setIsloggingOut(false);
      }
    }, authConstants.TIME_OUT_MESSAGE);
  };

  console.log(isLoggingOut)

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, isLoggedIn: !!user }}>
      {
          isLoggingOut ? 
              <SystemMessage type="info" message={"Logging Out..."} position="slide-down" />
          : null
      }
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);