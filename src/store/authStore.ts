import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import type { Session, User as SupabaseUser } from '@supabase/supabase-js';

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

interface AuthStore {
  user: User | null;
  session: Session | null;
  initialized: boolean;
  loading: boolean;
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  setInitialized: (val: boolean) => void;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  initialize: () => Promise<void>;
}

async function syncProfile(supabaseUser: SupabaseUser): Promise<User | null> {
  if (!supabase) return null;

  let { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', supabaseUser.id)
    .maybeSingle();

  if (!profile) {
    const fullName = supabaseUser.user_metadata?.full_name || '';
    const avatarUrl = supabaseUser.user_metadata?.avatar_url || '';

    const { data: newProfile, error: insertError } = await supabase
      .from('profiles')
      .insert({
        id: supabaseUser.id,
        email: supabaseUser.email!,
        full_name: fullName,
        avatar_url: avatarUrl,
      })
      .select()
      .maybeSingle();

    if (!insertError && newProfile) {
      profile = newProfile;
    }
  }

  return {
    id: supabaseUser.id,
    email: supabaseUser.email!,
    full_name: profile?.full_name || supabaseUser.user_metadata?.full_name,
    avatar_url: profile?.avatar_url || supabaseUser.user_metadata?.avatar_url,
  };
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  session: null,
  initialized: false,
  loading: true,

  setUser: (user) => set({ user }),
  setSession: (session) => set({ session }),
  setInitialized: (val) => set({ initialized: val, loading: false }),

  initialize: async () => {
    if (!supabase) {
      set({ user: null, session: null, initialized: true, loading: false });
      return;
    }

    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        const userData = await syncProfile(session.user);
        set({ user: userData, session, initialized: true, loading: false });
      } else {
        set({ user: null, session: null, initialized: true, loading: false });
      }

      supabase.auth.onAuthStateChange(async (event, newSession) => {
        if (event === 'SIGNED_IN' && newSession?.user) {
          const userData = await syncProfile(newSession.user);
          set({ user: userData, session: newSession, loading: false });
        } else if (event === 'SIGNED_OUT') {
          set({ user: null, session: null, loading: false });
        } else if (event === 'TOKEN_REFRESHED' && newSession?.user) {
          const userData = await syncProfile(newSession.user);
          set({ user: userData, session: newSession });
        } else if (event === 'USER_UPDATED' && newSession?.user) {
          const userData = await syncProfile(newSession.user);
          set({ user: userData, session: newSession });
        }
      });
    } catch (error) {
      console.error('Auth initialization error:', error);
      set({ user: null, session: null, initialized: true, loading: false });
    }
  },

  signIn: async (email: string, password: string) => {
    if (!supabase) {
      return { error: 'Supabase is not configured. Please add your credentials in .env file.' };
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data?.user) {
        const userData = await syncProfile(data.user);
        set({ user: userData, session: data.session });
      }

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Failed to sign in' };
    }
  },

  signUp: async (email: string, password: string, fullName: string) => {
    if (!supabase) {
      return { error: 'Supabase is not configured. Please add your credentials in .env file.' };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName },
        },
      });

      if (error) throw error;

      if (data?.user) {
        await supabase.from('profiles').insert({
          id: data.user.id,
          email: data.user.email!,
          full_name: fullName,
        });

        const userData: User = {
          id: data.user.id,
          email: data.user.email!,
          full_name: fullName,
          avatar_url: data.user.user_metadata?.avatar_url,
        };
        set({ user: userData, session: data.session });
      }

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Failed to sign up' };
    }
  },

  signInWithGoogle: async () => {
    if (!supabase) {
      return { error: 'Supabase is not configured. Please add your credentials in .env file.' };
    }

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) throw error;

      return { error: null };
    } catch (error: any) {
      return { error: error.message || 'Failed to sign in with Google' };
    }
  },

  signOut: async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    set({ user: null, session: null });
  },
}));
