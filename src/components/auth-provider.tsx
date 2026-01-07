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
    if (isUserLoading) {
      // Do nothing while user state is loading to prevent premature redirects.
      return;
    }

    const isProtectedRoute = protectedRoutes.includes(pathname);
    const isAuthRoute = authRoutes.includes(pathname);

    // If user is not logged in and is trying to access a protected route, redirect to login.
    if (!user && isProtectedRoute) {
      router.push('/login');
    }

    // If user is logged in and is trying to access an auth route (login/signup), redirect to home.
    if (user && isAuthRoute) {
      router.push('/');
    }
  }, [user, isUserLoading, router, pathname]);

  // While loading, show a spinner on all routes to prevent content flash.
  if (isUserLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spinner size="large" />
      </div>
    );
  }

  const isProtectedRoute = protectedRoutes.includes(pathname);
  const isAuthRoute = authRoutes.includes(pathname);

  // If user is not logged in and trying to access a protected route, show a spinner while redirecting.
  if (!user && isProtectedRoute) {
    return (
        <div className="flex h-screen items-center justify-center">
            <Spinner size="large" />
        </div>
    );
  }

  // If user is logged in and trying to access an auth route, show a spinner while redirecting.
  if (user && isAuthRoute) {
    return (
        <div className="flex h-screen items-center justify-center">
            <Spinner size="large" />
        </div>
    );
  }

  // In all other valid cases (e.g., logged-in user on protected route, or logged-out user on auth route),
  // render the children.
  return <>{children}</>;
}
