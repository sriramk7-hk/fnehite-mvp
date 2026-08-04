import { useEffect } from 'react';
import { router, usePathname } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

const PUBLIC_PATHS = new Set<string>([
  '/',
  '/landing-page',
  '/login',
  '/register',
  '/onboarding',
  '/forgot-pin',
]);

function isPublicPath(pathname: string | null | undefined): boolean {
  if (!pathname) return true;
  if (PUBLIC_PATHS.has(pathname)) return true;
  if (pathname.startsWith('/(auth)')) return true;
  return false;
}

export function AuthGate() {
  const { isLoading, isLoggedIn } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    if (isLoading) return;
    if (isLoggedIn) return;
    if (isPublicPath(pathname)) return;
    router.replace('/');
  }, [isLoading, isLoggedIn, pathname]);

  return null;
}

export default AuthGate;
