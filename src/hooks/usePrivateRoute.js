// hooks/usePrivateRoute.js
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import useAuth from '@/hooks/useAuth';

export const usePrivateRoute = () => {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      // Store the current URL to redirect back after login
      const currentPath = window.location.pathname;
      const searchParams = window.location.search;
      const fullPath = currentPath + searchParams;
      
      router.push(`/login?redirect=${encodeURIComponent(fullPath)}`);
    }
  }, [user, loading, router]);

  return { user, loading };
};

export const useRequireAuth = () => {
  const { user, loading } = useAuth();
  const router = useRouter();

  const requireAuth = (callback) => {
    if (!loading) {
      if (!user) {
        // Store the current URL to redirect back after login
        const currentPath = window.location.pathname;
        const searchParams = window.location.search;
        const fullPath = currentPath + searchParams;
        
        router.push(`/login?redirect=${encodeURIComponent(fullPath)}`);
        return false;
      }
      return callback();
    }
    return false;
  };

  return { user, loading, requireAuth };
};