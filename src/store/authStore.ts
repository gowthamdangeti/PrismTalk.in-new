import { create } from 'zustand';
import { supabase } from '@/lib/supabase';

interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

interface AuthStore {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  checkSession: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  loading: true,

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

      if (data.user) {
        let { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .maybeSingle();

        if (!profile) {
          const fullName = data.user.user_metadata?.full_name || '';
          const avatarUrl = data.user.user_metadata?.avatar_url || '';
          const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: data.user.id,
              email: data.user.email!,
              full_name: fullName,
              avatar_url: avatarUrl,
            })
            .select()
            .maybeSingle();
          
          if (!insertError && newProfile) {
            profile = newProfile;
          }
        }

        const userData: User = {
          id: data.user.id,
          email: data.user.email!,
          full_name: profile?.full_name || data.user.user_metadata?.full_name,
          avatar_url: profile?.avatar_url || data.user.user_metadata?.avatar_url,
        };
        set({ user: userData });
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
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        await supabase.from('profiles').insert({
          id: data.user.id,
          email: data.user.email!,
          full_name: fullName,
        });

        set({ user: { id: data.user.id, email: data.user.email!, full_name: fullName } });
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
          redirectTo: `${window.location.origin}/dashboard`,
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
    set({ user: null });
  },

  checkSession: async () => {
    if (!supabase) {
      set({ user: null, loading: false });
      return;
    }

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        let { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .maybeSingle();

        if (!profile) {
          const fullName = user.user_metadata?.full_name || '';
          const avatarUrl = user.user_metadata?.avatar_url || '';
          const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert({
              id: user.id,
              email: user.email!,
              full_name: fullName,
              avatar_url: avatarUrl,
            })
            .select()
            .maybeSingle();
          
          if (!insertError && newProfile) {
            profile = newProfile;
          }
        }

        const userData: User = {
          id: user.id,
          email: user.email!,
          full_name: profile?.full_name || user.user_metadata?.full_name,
          avatar_url: profile?.avatar_url || user.user_metadata?.avatar_url,
        };

        set({ user: userData, loading: false });
      } else {
        set({ user: null, loading: false });
      }
    } catch (error) {
      set({ user: null, loading: false });
    }
  },
}));

// Initialize auth check
if (supabase) {
  useAuthStore.getState().checkSession();

  // Listen for auth changes
  supabase.auth.onAuthStateChange((_event: any, session: any) => {
    if (session?.user) {
      useAuthStore.getState().checkSession();
    } else {
      useAuthStore.setState({ user: null, loading: false });
    }
  });
} else {
  useAuthStore.setState({ user: null, loading: false });
}
