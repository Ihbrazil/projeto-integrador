import { create } from "zustand";
import { persist } from "zustand/middleware";


type AuthSessionType = {
  token: string;
  setToken: (novoToken: string) => void;
}

export const useAuthSessionStore = create<AuthSessionType>()(
  persist((set) => ({
      token: '',
      setToken: (novoToken: string) => set((state) => ({ ...state, token: novoToken })),
    }),
    {
      name: '@auth-session-store',
    }
  )
);