import api from './api';
import { LoginCredentials, AuthTokens, User } from '@/types';

export const authService = {
  async login(credentials: LoginCredentials): Promise<{ tokens: AuthTokens; user: User }> {
    const tokenResponse = await api.post<AuthTokens>('/auth/login/', credentials);
    const tokens = tokenResponse.data;
    
    // Guardar tokens
    localStorage.setItem('tokens', JSON.stringify(tokens));
    
    // Obtener información del usuario
    const userResponse = await api.get<User>('/users/me/');
    const user = userResponse.data;
    localStorage.setItem('user', JSON.stringify(user));
    
    return { tokens, user };
  },

  logout(): void {
    localStorage.removeItem('tokens');
    localStorage.removeItem('user');
  },

  getStoredAuth(): { tokens: AuthTokens | null; user: User | null } {
    if (typeof window === 'undefined') {
      return { tokens: null, user: null };
    }
    
    const tokensStr = localStorage.getItem('tokens');
    const userStr = localStorage.getItem('user');
    
    return {
      tokens: tokensStr ? JSON.parse(tokensStr) : null,
      user: userStr ? JSON.parse(userStr) : null,
    };
  },

  isAuthenticated(): boolean {
    const { tokens } = this.getStoredAuth();
    return !!tokens?.access;
  },
};
