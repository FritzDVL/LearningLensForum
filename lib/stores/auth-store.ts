import { Session, ProfileSession, Profile } from "@lens-protocol/react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  profile: Profile | null;
  walletAddress: string | null;
  isWalletConnected: boolean;
  isLoggedIn: boolean;

  setProfile: (profile: Profile | null) => void;
  setWalletAddress: (address: string | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      profile: null,
      walletAddress: null,
      isWalletConnected: false,
      isLoggedIn: false,

      setProfile: (profile) =>
        set({
          profile,
          isLoggedIn: profile !== null,
        }),

      setWalletAddress: (address) =>
        set({
          walletAddress: address,
          isWalletConnected: address !== null && address !== undefined && address !== "",
        }),
    }),
    {
      name: "learning-lens-auth",
      partialize: (state) => ({
        profile: state.profile,
        isLoggedIn: state.isLoggedIn,
      }),
    },
  ),
);
