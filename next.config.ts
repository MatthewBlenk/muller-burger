import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // As páginas do Clube (HTML estático em public/clube) linkam "../index.html" para voltar ao site.
      { source: "/index.html", destination: "/", permanent: true },
      // /clube sem arquivo: o Clube ainda é estático (vira rota do Next na fase 3).
      { source: "/clube", destination: "/clube/index.html", permanent: false },
    ];
  },
};

export default nextConfig;
