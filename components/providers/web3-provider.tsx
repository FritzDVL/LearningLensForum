"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LensProvider, LensConfig, production } from "@lens-protocol/react-web";
import { bindings as wagmiBindings } from "@lens-protocol/wagmi";
import { ConnectKitProvider, getDefaultConfig } from "connectkit";
import { WagmiProvider, createConfig, http } from "wagmi";
import { mainnet, polygon, zksync } from "wagmi/chains";
import { ReactNode } from "react";

const queryClient = new QueryClient();

const config = createConfig(
  getDefaultConfig({
    // Your personal WalletConnect Project ID
    walletConnectProjectId: process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "",

    // Required App Info
    appName: "Learning Lens Forum",

    // Optional App Info
    appDescription: "A decentralized forum built on Lens Protocol",
    appUrl: "https://family.co", // your app's url
    appIcon: "https://family.co/logo.png", // your app's icon

    chains: [zksync, mainnet, polygon],
    transports: {
      [zksync.id]: http(),
      [mainnet.id]: http(),
      [polygon.id]: http(),
    },
  })
);

const lensConfig: LensConfig = {
  bindings: wagmiBindings(config),
  environment: production,
};

export function Web3Provider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <LensProvider config={lensConfig}>
          <ConnectKitProvider>
            {children}
          </ConnectKitProvider>
        </LensProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
