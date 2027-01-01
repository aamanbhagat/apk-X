'use client';

import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ADMIN_EMAIL, auth, googleProvider } from '@/lib/firebase/client';

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  authError: string | null;
  fallbackSignInUrl: string | null;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  isAdmin: false,
  authError: null,
  fallbackSignInUrl: null,
  signInWithGoogle: async () => null,
  signOutUser: async () => {},
});

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);
  const [fallbackSignInUrl, setFallbackSignInUrl] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    setFallbackSignInUrl(null);

    if (typeof window === 'undefined') return null;

    // Firebase Auth pre-authorizes localhost, not numeric 127.0.0.1.
    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === '127.0.0.1') {
      standaloneUrl.hostname = 'localhost';
      window.location.replace(standaloneUrl.toString());
      return null;
    }

    if (window.self !== window.top) {
      setFallbackSignInUrl(standaloneUrl.toString());
      setAuthError('Please open this page in a new browser tab to sign in with Google.');
      return null;
    }

    try {
      const cred = await signInWithPopup(auth, googleProvider);
      return cred.user;
    } catch (err) {
      const code = (err as { code?: string })?.code ?? '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        code === 'auth/unauthorized-domain'
      ) {
        setFallbackSignInUrl(standaloneUrl.toString());
        setAuthError(
          code === 'auth/unauthorized-domain'
            ? 'This domain is still propagating for Google Sign-In. Wait ~60 seconds and reload, or open in a standalone tab.'
            : 'Sign-in popup was blocked or closed. Please allow popups or open in a browser tab.'
        );
      } else {
        setAuthError(err instanceof Error ? err.message : 'Unable to sign in right now.');
      }
      return null;
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const isAdmin = Boolean(
    user && user.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  const value = useMemo(
    () => ({
      user,
      loading,
      isAdmin,
      authError,
      fallbackSignInUrl,
      signInWithGoogle,
      signOutUser,
    }),
    [user, loading, isAdmin, authError, fallbackSignInUrl, signInWithGoogle, signOutUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
