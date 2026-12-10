import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/frontend/index.html", destination: "/" },
      { source: "/pages/colecoes.html", destination: "/pages/colecoes" },
      { source: "/pages/contato.html", destination: "/pages/contato" },
      { source: "/pages/infantil.html", destination: "/pages/infantil" },
      { source: "/pages/informacoes.html", destination: "/pages/informacoes" },
      { source: "/pages/panther.html", destination: "/pages/panther" },
      { source: "/pages/tokai.html", destination: "/pages/tokai" },
    ];
  },
};

export default nextConfig;
