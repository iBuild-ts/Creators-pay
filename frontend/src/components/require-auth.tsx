'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  const isDemo =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('demo') === '1';

  useEffect(() => {
    if (!isDemo && !isLoading && !isAuthenticated) {
      router.replace('/auth/login');
    }
  }, [isAuthenticated, isLoading, isDemo, router]);

  if (isDemo) return <>{children}</>;
  if (user?.id === 'demo-user') return <>{children}</>;
  if (isLoading) return null;
  if (!isAuthenticated) return null;

  return <>{children}</>;
}
