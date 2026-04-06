import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { RiotAccount, User } from '../types';


interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  
  login: (token: string, user: User) => void;
  logout: () => void;
  setRiotAccount: (riotAccount: RiotAccount) => void;
  finishLoading: () => void;
  updateUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      
      login: (token, user) => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('tracker_token', token);
        }
        set({ user, isAuthenticated: true, isLoading: false });
      },
      
      logout: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('tracker_token');
        }
        set({ user: null, isAuthenticated: false, isLoading: false });
      },

      setRiotAccount: (riotAccount) => set((state) => {
        if (!state.user) return state;
        return { user: { ...state.user, riotAccount } };
      }),

      finishLoading: () => set({ isLoading: false }),

	  updateUser: (updatedUser) => set({ user: updatedUser }),
    }),
    {
      name: 'tracker_user_storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated 
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.finishLoading();
      },
    }
  )
);