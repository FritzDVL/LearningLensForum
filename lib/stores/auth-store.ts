import { create } from 'zustand'

interface AuthState {
  walletAddress: string | null
  setWalletAddress: (address: string | null) => void
  isLoggedIn: boolean
  setIsLoggedIn: (isLoggedIn: boolean) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  walletAddress: null,
  setWalletAddress: (address) => set({ walletAddress: address }),
  isLoggedIn: false,
  setIsLoggedIn: (isLoggedIn) => set({ isLoggedIn: isLoggedIn }),
}))
