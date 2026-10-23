import { DarkTheme, DefaultTheme, ThemeProvider as NavigationThemeProvider } from '@react-navigation/native';
import { Stack, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { AuthProvider } from '@/context/AuthContext';
import { MessageProvider } from '@/context/MessageContext';
import { NetworkProvider } from '@/context/NetworkContext';
import { PinProvider } from '@/context/PinContext';
import { ThemeProvider as FinhiteThemeProvider, useThemeMode } from '@/context/ThemeContext';
import { PinGate } from '@/components/pin/pin-gate';
import { AuthGate } from '@/components/auth/auth-gate';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
const queryClient = new QueryClient();

import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider';
import '@/global.css';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <FinhiteThemeProvider>
      <ThemedShell />
    </FinhiteThemeProvider>
  );
}

function ThemedShell() {
  const { resolved } = useThemeMode();
  const route = useSegments().join('/');
  const isProfileHub = route === '(members)/edit/[id]' || route === '(members)/edit/[id]/index';

  return (
    <GluestackUIProvider mode={resolved}>
      <NavigationThemeProvider value={resolved === 'dark' ? DarkTheme : DefaultTheme}>
        <QueryClientProvider client={queryClient}>
          <NetworkProvider>
            <MessageProvider>
              <AuthProvider>
                <PinProvider>
                  <Stack
                    screenOptions={{
                      headerShown: false,
                    }}
                  >
                    <Stack.Screen name="index" options={{ headerShown: false }} />
                    <Stack.Screen name="(auth)/landing-page" options={{ headerShown: false }} />
                    <Stack.Screen name="(auth)/login" options={{ headerShown: false }} />
                    <Stack.Screen name="(auth)/register" options={{ headerShown: false }} />
                    <Stack.Screen name="(auth)/forgot-pin" options={{ headerShown: false }} />
                    <Stack.Screen name="(members)/edit/[id]" options={{ headerShown: false }} />
                    <Stack.Screen name="(bank-accounts)/index" options={{ headerShown: false }} />
                    <Stack.Screen name="(bank-accounts)/add" options={{ headerShown: false }} />
                    <Stack.Screen name="(bank-accounts)/[bankId]/index" options={{ headerShown: false }} />
                    <Stack.Screen name="(bank-accounts)/[bankId]/create-autopay" options={{ headerShown: false }} />
                    <Stack.Screen name="(investment)/premade/[id]/index" options={{ headerShown: false }} />
                    <Stack.Screen name="(investment)/premade/[id]/invest" options={{ headerShown: false }} />
                    <Stack.Screen name="(portfolio)/member-investment" options={{ headerShown: false }} />
                    <Stack.Screen name="(memories)/add-memory" options={{ headerShown: false }} />
                    <Stack.Screen name="(memories)/memories-timeline" options={{ headerShown: false }} />
                    <Stack.Screen name="(profile)/index" options={{ headerShown: false }} />
                    <Stack.Screen name="(profile)/customer-support" options={{ headerShown: false }} />
                    <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
                    <Stack.Screen name="(cart)" options={{ headerShown: false }} />
                  </Stack>
                  <PinGate />
                  <AuthGate />
                </PinProvider>
              </AuthProvider>
            </MessageProvider>
          </NetworkProvider>
        </QueryClientProvider>
        <StatusBar style={isProfileHub || resolved === 'dark' ? 'light' : 'dark'} />
      </NavigationThemeProvider>
    </GluestackUIProvider>
  );
}
