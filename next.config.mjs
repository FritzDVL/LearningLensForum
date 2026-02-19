/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false };
    // Ignore HeartbeatWorker.js completely to avoid WalletConnect/ConnectKit build errors
    config.module.rules.push({
      test: /HeartbeatWorker\.js$/,
      loader: "ignore-loader",
    });
    return config;
  },
};

export default nextConfig;
