import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  output: "standalone",
  assetPrefix: "/home",
  // El sitio no usa next/image: se apaga el optimizador (/_next/image) para no exponerlo.
  // Ver avisos de Next.js sobre ejecución remota en Image Optimization (AVIF y SVG), 2026-12.
  images: { unoptimized: true },
};

export default nextConfig;
