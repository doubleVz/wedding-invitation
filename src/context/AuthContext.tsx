import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Template } from '../types/database';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface AuthUser {
  id?: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  planType?: 'free' | 'basic' | 'vip';
  isDemo?: boolean;
}

interface AuthContextType {
  user: AuthUser | null;
  authLoading: boolean;
  setUser: (user: AuthUser | null) => void;
  logout: () => Promise<void>;
  isAuthModalOpen: boolean;
  pendingTemplate: Template | null;
  openAuthModal: (template?: Template) => void;
  closeAuthModal: () => void;
  handleCreateWithTemplate: (template: Template) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const DEMO_USER_STORAGE_KEY = 'rose_demo_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUserState] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem(DEMO_USER_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authLoading, setAuthLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingTemplate, setPendingTemplate] = useState<Template | null>(null);
  const navigate = useNavigate();

  const setUser = (nextUser: AuthUser | null) => {
    setUserState(nextUser);
    if (nextUser) {
      localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(DEMO_USER_STORAGE_KEY);
    }
  };

  useEffect(() => {
    let mounted = true;

    const loadProfileAndSession = async () => {
      if (!isSupabaseConfigured()) {
        if (mounted) setAuthLoading(false);
        return;
      }

      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user && mounted) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('full_name, avatar_url, plan_type')
            .eq('id', session.user.id)
            .maybeSingle();

          setUser({
            id: session.user.id,
            email: session.user.email || '',
            fullName:
              profile?.full_name ||
              session.user.user_metadata?.full_name ||
              session.user.email?.split('@')[0],
            avatarUrl:
              profile?.avatar_url || session.user.user_metadata?.avatar_url,
            planType: (profile?.plan_type as 'free' | 'basic' | 'vip') || 'free',
          });
        }
      } finally {
        if (mounted) setAuthLoading(false);
      }
    };

    loadProfileAndSession();

    if (!isSupabaseConfigured()) {
      return () => {
        mounted = false;
      };
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (!mounted) return;
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('full_name, avatar_url, plan_type')
          .eq('id', session.user.id)
          .maybeSingle();

        setUser({
          id: session.user.id,
          email: session.user.email || '',
          fullName:
            profile?.full_name ||
            session.user.user_metadata?.full_name ||
            session.user.email?.split('@')[0],
          avatarUrl:
            profile?.avatar_url || session.user.user_metadata?.avatar_url,
          planType: (profile?.plan_type as 'free' | 'basic' | 'vip') || 'free',
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    if (isSupabaseConfigured()) {
      await supabase.auth.signOut();
    }
    setUser(null);
    navigate('/');
  };

  const openAuthModal = (template?: Template) => {
    setPendingTemplate(template || null);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setPendingTemplate(null);
  };

  const handleCreateWithTemplate = (template: Template) => {
    if (!user) {
      openAuthModal(template);
    } else {
      navigate(`/chinh-sua/new?template=${template.code}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        setUser,
        logout,
        isAuthModalOpen,
        pendingTemplate,
        openAuthModal,
        closeAuthModal,
        handleCreateWithTemplate,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
