'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { useUser } from '@/firebase';
import { Spinner } from './spinner';

const protectedRoutes = ['/'];
const authRoutes = ['/login', '/signup'];

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (isUserLoading) return; // Wait until user is loaded

    const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
    const isAuthRoute = authRoutes.includes(pathname);

    if (!user && isProtectedRoute) {
      router.push('/login');
    }

    if (user && isAuthRoute) {
      router.push('/');
    }
  }, [user, isUserLoading, router, pathname]);

  if (isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  // Allow access to auth pages if not logged in
  if (!user && authRoutes.includes(pathname)) {
    return <>{children}</>;
  }
  
  // Allow access to protected pages if logged in
  if (user && protectedRoutes.some(route => pathname.startsWith(route))) {
    return <>{children}</>;
  }

  // For cases where routing is not yet complete, show a spinner
  if ((!user && protectedRoutes.some(route => pathname.startsWith(route))) || (user && authRoutes.includes(pathname))) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  return <>{children}</>;
}
