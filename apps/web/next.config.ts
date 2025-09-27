import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: 'export',   // JANGAN ada baris ini
  eslint: { ignoreDuringBuilds: true } // opsional biar lint gak block
};

export default nextConfig;
