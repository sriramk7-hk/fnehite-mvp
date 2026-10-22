import React, { createContext, useContext, useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import * as authType from '@/types/auth';
import AuthApi, { userKeys } from '@/api/auth';
import storage from "@/utils/storage";
import authConstants from "@/constants/auth";
import SystemMessage from '@/components/system-message';
import axios from '@/utils/axios';

const AuthContext = createContext<authType.AuthContextType>({
  user: null,
  login: async () => { },
  logout: () => { },
  isLoading: true,
  isLoggedIn: false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<authType.User>(null);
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

      const userInfo = userDetails?.user?.userInfo;
      const registeredAt = userInfo?.createdAt ? new Date(userInfo.createdAt) : null;
      const registrationYear = registeredAt && !Number.isNaN(registeredAt.getTime())
        ? registeredAt.getUTCFullYear()
        : null;
      const nextUser: authType.User = userInfo ? { ...userInfo, registrationYear } : null;
      setUser(nextUser);
      axios.setHasActiveSession(!!nextUser);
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
        const [token, refreshToken] = await Promise.all([
          storage.secureGetItem<string>(authConstants.AUTH_TOKEN),
          storage.secureGetItem<string>(authConstants.REFRESH_TOKEN),
        ]);

        if (!token || !refreshToken) {
          await axios.removeAuthToken();
          return;
        }

        axios.setAuthHeader(token);
        await fetchAndSetUser();
      } catch (error) {
        console.warn('Existing token failed to validate. Clearing session.', error);
        setUser(null);
        axios.setHasActiveSession(false);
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
        axios.setHasActiveSession(false);
        await Promise.all([
          storage.clearStorage(),
          storage.secureRemoveItem(authConstants.AUTH_TOKEN),
          storage.secureRemoveItem(authConstants.REFRESH_TOKEN),
        ]);
        queryClient.removeQueries({ queryKey: userKeys.all });
      } finally {
        setIsloggingOut(false);
      }
    }, authConstants.TIME_OUT_MESSAGE);
  };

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
