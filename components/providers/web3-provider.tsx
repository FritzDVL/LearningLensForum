"use client";

import { ConnectProvider } from "@/components/providers/connect-provider";
import { lensClient } from "@/lib/lens/client";
import { chains } from "@lens-chain/sdk/viem";
import { LensProvider, production as lensProduction, staging as lensStaging } from "@lens-protocol/react-web";
import { bindings } from "@lens-protocol/wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ConnectKitProvider, getDefaultConfig } from "connectkit";
import { ReactNode } from "react";
import { WagmiProvider, createConfig, http } from "wagmi";
import { Env, getCurrentEnv } from "@/lib/env";

const queryClient = new QueryClient();

const env = getCurrentEnv();
const isMainnet = env === Env.MAINNET;

const selectedChain = isMainnet ? chains.mainnet : chains.testnet;
const selectedRpc = isMainnet
  ? http("https://rpc.lens.xyz")
  : http("https://rpc.testnet.lens.dev");

const wagmiConfig = createConfig(
  getDefaultConfig({
    chains: [selectedChain],
    transports: {
      [selectedChain.id]: selectedRpc,
    },
    walletConnectProjectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || "",
    appName: "LearningLensForum",
    appDescription: "A decentralized forum built on Lens Protocol",
    appUrl: "https://learninglens.forum",
    appIcon: "https://learninglens.forum/logo.png",
  }),
);

const lensConfig = {
  bindings: bindings(wagmiConfig),
  environment: isMainnet ? lensProduction : lensStaging,
};

export function Web3Provider({ children }: { children: ReactNode }) {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <ConnectKitProvider>
          <LensProvider config={lensConfig}>
            <ConnectProvider>{children}</ConnectProvider>
          </LensProvider>
        </ConnectKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}
