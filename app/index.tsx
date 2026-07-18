import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import storage from '@/utils/storage';
import authConstants from '@/constants/auth';

export default function SplashScreen() {
  const { isLoading, isLoggedIn } = useAuth();
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const seen = await storage.getItem(authConstants.ONBOARDING_SEEN);
      setHasSeenOnboarding(Boolean(seen));
    })();
  }, []);

  useEffect(() => {
    if (isLoading) return;
    if (hasSeenOnboarding === null) return;

    if (isLoggedIn) router.replace('/(tabs)');
    else if (!hasSeenOnboarding) router.replace('/(auth)/onboarding');
    else router.replace('/(auth)/landing-page');
  }, [isLoading, isLoggedIn, hasSeenOnboarding]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>FINHITE MEP</Text>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 20,
    color: '#007AFF',
  },
});
