import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Fija la raíz explícitamente: hay un package-lock.json ajeno al proyecto
  // en el home del usuario (C:\Users\tinchi) que confundía la detección
  // automática de workspace de Turbopack.
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
};

export default nextConfig;
