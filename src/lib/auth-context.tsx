import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase, supabaseConfigured } from '@/lib/supabase';
import type { UserProfile } from '@/types';

interface ProfileRow {
  id: string;
  email: string;
  full_name: string;
  preferred_jurisdiction: string;
  preferred_language: string;
  avatar_url: string | null;
  created_at: string;
}

function mapRowToProfile(row: ProfileRow): UserProfile {
  return {
    id: row.id,
    email: row.email,
    fullName: row.full_name,
    preferredJurisdiction: row.preferred_jurisdiction,
    preferredLanguage: row.preferred_language,
    avatarUrl: row.avatar_url ?? undefined,
    createdAt: row.created_at,
  };
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
  updatePassword: (password: string) => Promise<{ error: string | null }>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: string | null }>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile(userId: string, email: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error loading profile:', error);
      return;
    }

    if (data) {
      setProfile(mapRowToProfile(data as ProfileRow));
    } else {
      const { data: inserted } = await supabase
        .from('profiles')
        .insert({
          id: userId,
          email,
          full_name: '',
          preferred_jurisdiction: 'India',
          preferred_language: 'English',
        })
        .select()
        .maybeSingle();
      if (inserted) setProfile(mapRowToProfile(inserted as ProfileRow));
    }
  }

  useEffect(() => {
    if (!supabaseConfigured) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) {
        loadProfile(s.user.id, s.user.email ?? '').finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    }).catch(() => setLoading(false));

    supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) {
        loadProfile(s.user.id, s.user.email ?? '');
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
  }, []);

  async function signUp(email: string, password: string, fullName: string) {
    if (!supabaseConfigured) return { error: 'Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.' };

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) return { error: error.message };
    if (data.user) {
      await supabase.from('profiles').upsert({
        id: data.user.id,
        email,
        full_name: fullName,
        preferred_jurisdiction: 'India',
        preferred_language: 'English',
      });
    }
    return { error: null };
  }

  async function signIn(email: string, password: string) {
    if (!supabaseConfigured) return { error: 'Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.' };

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    return { error: null };
  }

  async function signOut() {
    await supabase.auth.signOut();
    setProfile(null);
  }

  async function resetPassword(email: string) {
    if (!supabaseConfigured) return { error: 'Supabase is not configured. Add the VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.' };

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) return { error: error.message };
    return { error: null };
  }

  async function updatePassword(password: string) {
    if (!supabaseConfigured) {
      return { error: 'Supabase is not configured.' };
    }

    const { error } = await supabase.auth.updateUser({ password });
    if (error) return { error: error.message };

    return { error: null };
  }

  async function updateProfile(updates: Partial<UserProfile>) {
    if (!user) return { error: 'Not authenticated' };
    const updateData: Record<string, string> = {};
    if (updates.fullName !== undefined) updateData.full_name = updates.fullName;
    if (updates.preferredJurisdiction !== undefined) updateData.preferred_jurisdiction = updates.preferredJurisdiction;
    if (updates.preferredLanguage !== undefined) updateData.preferred_language = updates.preferredLanguage;
    if (updates.avatarUrl !== undefined) updateData.avatar_url = updates.avatarUrl;

    const { error } = await supabase
      .from('profiles')
      .update(updateData)
      .eq('id', user.id);
    if (error) return { error: error.message };
    await refreshProfile();
    return { error: null };
  }

  async function refreshProfile() {
    if (user) await loadProfile(user.id, user.email ?? '');
  }

  return (
    <AuthContext.Provider
      value={{ user, profile, session, loading, signUp, signIn, signOut, resetPassword, updatePassword, updateProfile, refreshProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
