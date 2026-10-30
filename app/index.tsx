import { useCallback, useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useAuth } from '@/context/AuthContext';
import storage from '@/utils/storage';
import authConstants from '@/constants/auth';
import { SplashScreen } from '@/components/splash/splash-screen';

export default function Index() {
  const { isLoading, isLoggedIn } = useAuth();
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const seen = await storage.getItem(authConstants.ONBOARDING_SEEN);
      setHasSeenOnboarding(Boolean(seen));
    })();
  }, []);

  useEffect(() => {
    if (isLoading || hasSeenOnboarding === null) return;
    if (isLoggedIn) router.replace('/(tabs)');
  }, [isLoading, isLoggedIn, hasSeenOnboarding]);

  const handleContinue = useCallback(() => {
    if (!hasSeenOnboarding) router.replace('/(auth)/onboarding');
    else router.replace('/(auth)/landing-page');
  }, [hasSeenOnboarding]);

  const resolving = isLoading || hasSeenOnboarding === null;
  if (resolving || isLoggedIn) {
    return <SplashScreen loading />;
  }

  return <SplashScreen onContinue={handleContinue} />;
}
