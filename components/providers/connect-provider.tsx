"use client";

import { useAuthStore } from "@/lib/stores/auth-store";
import { useAccount } from "wagmi";
import { useModal } from "connectkit";
import { useEffect, ReactNode } from "react";

export function ConnectProvider({ children }: { children: ReactNode }) {
  const { isConnected, address } = useAccount();
  const setWalletAddress = useAuthStore((s) => s.setWalletAddress);
  const { open, setOpen } = useModal();

  useEffect(() => {
    setWalletAddress(isConnected ? address ?? null : null);
  }, [isConnected, address, setWalletAddress]);

  useEffect(() => {
    if (isConnected && address) {
      setOpen(false);
    }
  }, [isConnected, address, setOpen]);

  return <>{children}</>;
}
