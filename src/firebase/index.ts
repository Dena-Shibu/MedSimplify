'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore'

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  if (!getApps().length) {
    const isDev = process.env.NODE_ENV === 'development';
    let firebaseApp: FirebaseApp;
    
    try {
      firebaseApp = initializeApp();
    } catch (e) {
      if (isDev) {
        console.warn('Automatic initialization failed. Falling back to firebase config object.', e);
      }
      firebaseApp = initializeApp(firebaseConfig);
    }
    
    const sdks = getSdks(firebaseApp);
    
    if (isDev && typeof window !== 'undefined' && window.location.hostname === 'localhost') {
        // Set up emulators
        // connectAuthEmulator(sdks.auth, 'http://localhost:9099', { disableWarnings: true });
        // connectFirestoreEmulator(sdks.firestore, 'localhost', 8080);
    }

    return sdks;
  }

  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
