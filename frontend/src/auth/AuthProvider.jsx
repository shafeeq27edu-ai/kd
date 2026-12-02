import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import supabase from '../services/supabase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return undefined;
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoading(false);
    });

    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (error) {
          console.error('Unable to restore the Supabase session:', error.message);
          setSession(null);
        } else {
          setSession(data.session);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Unable to restore the Supabase session:', error);
        setSession(null);
        setLoading(false);
      });

    return () => subscription.unsubscribe();
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) {
      throw new Error('Supabase authentication is not configured.');
    }

    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    setSession(null);
  }, []);

  const signInWithPassword = useCallback(async (credentials) => {
    if (!supabase) {
      throw new Error('Supabase authentication is not configured.');
    }

    const { data, error } = await supabase.auth.signInWithPassword(credentials);
    if (error) throw error;
    setSession(data.session);
    return data;
  }, []);

  const value = useMemo(
    () => ({
      session,
      user: session?.user ?? null,
      loading,
      signInWithPassword,
      signOut,
    }),
    [session, loading, signInWithPassword, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
