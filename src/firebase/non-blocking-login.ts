'use client';
import {
  Auth, 
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { toast } from '@/hooks/use-toast';

/** Initiate email/password sign-in (non-blocking). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): Promise<void> {
  return new Promise((resolve, reject) => {
    signInWithEmailAndPassword(authInstance, email, password)
      .then(userCredential => {
        resolve();
      })
      .catch(error => {
        let errorMessage = 'An unexpected error occurred. Please try again.';
        if (error.code) {
          switch(error.code) {
              case 'auth/user-not-found':
              case 'auth/wrong-password':
              case 'auth/invalid-credential':
                  errorMessage = 'Invalid email or password.';
                  break;
              case 'auth/invalid-email':
                  errorMessage = 'Please enter a valid email address.';
                  break;
              default:
                  break;
          }
        }
        toast({
            variant: 'destructive',
            title: 'Login Failed',
            description: errorMessage,
        });
        reject(error);
      });
  });
}
