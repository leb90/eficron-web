import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Las fotos ya están en WebP y al tamaño justo: se sirven directo, sin demora en la primera visita.
  images: { unoptimized: true },
};

export default config;
