import { create } from 'zustand';
import { RiotAccount, User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean; // Útil para mostrar spinners enquanto o app carrega
  
  // Ações
  login: (token: string, user: User) => void;
  logout: () => void;
  setRiotAccount: (riotAccount: RiotAccount) => void; // Vamos usar na tela de /setup
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // Começa carregando até verificarmos o localStorage
  
  login: (token, user) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('tracker_token', token);
      localStorage.setItem('tracker_user', JSON.stringify(user));
    }
    set({ user, isAuthenticated: true, isLoading: false });
  },
  
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('tracker_token');
      localStorage.removeItem('tracker_user');
    }
    set({ user: null, isAuthenticated: false, isLoading: false });
  },

  // Essa função é mágica: atualiza o estado quando o cara vincula a conta da Riot
  setRiotAccount: (riotAccount) => set((state) => {
    if (!state.user) return state;
    
    const updatedUser = { ...state.user, riotAccount };
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('tracker_user', JSON.stringify(updatedUser));
    }
    
    return { user: updatedUser };
  }),
}));