import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  isAdmin: boolean;
  user: any | null;
  login: (user: any, isAdmin?: boolean) => void;
  logout: () => void;
  updateUser: (updates: any) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  isAdmin: false,
  user: null,
  login: (user, isAdmin = false) => set({ isAuthenticated: true, isAdmin, user }),
  logout: () => set({ isAuthenticated: false, isAdmin: false, user: null }),
  updateUser: (updates) => set((state) => ({
    user: state.user ? { ...state.user, ...updates } : null
  })),
}));
