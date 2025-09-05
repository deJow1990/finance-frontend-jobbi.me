'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type User = {
  userId: string;
  username: string;
  email: string;
};

type AuthSession = {
  user: User | null;
};

type Actions = {
  setSession: (session: AuthSession) => void;
  clearSession: () => void;
};

export const useAuthSession = create<AuthSession & Actions>()(
  persist(
    (set) => ({
      user: null,
      setSession: (session) => set(session),
      clearSession: () => set({ user: null }),
    }),
    {
      name: 'auth:session',
      partialize: (state) => ({ user: state.user }),
    }
  )
);