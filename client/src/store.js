import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuth = create(persist((set) => ({
  token: null,
  user: null,
  login: (session) => set(session),
  logout: () => set({ token: null, user: null }),
}), { name: 'housie-auth' }));
