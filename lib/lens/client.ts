import { LensClient, production, development } from "@lens-protocol/client";
import { Env, getCurrentEnv } from "@/lib/env";

const storage = typeof window !== "undefined" ? window.localStorage : undefined;

const env = getCurrentEnv();
const isTestnet = env === Env.TESTNET;

export const lensClient = new LensClient({
  environment: isTestnet ? development : production,
  storage: storage ?? undefined,
});
