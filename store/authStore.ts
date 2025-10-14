import { create } from 'zustand';

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  expiresIn: number | null;
  status: 'idle' | 'loading' | 'success' | 'error';
  setTokens: (tokens: { accessToken: string; refreshToken:string; expiresIn: number }) => void;
  clearTokens: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  accessToken: null,
  refreshToken: null,
  expiresIn: null,
  status: 'idle',
  setTokens: ({ accessToken, refreshToken, expiresIn }) =>
    set({
      accessToken,
      refreshToken,
      expiresIn,
      status: 'success',
    }),
  clearTokens: () =>
    set({
      accessToken: null,
      refreshToken: null,
      expiresIn: null,
      status: 'idle',
    }),
}));
