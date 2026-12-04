import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O layout raiz fica dentro de [lang]; a 404 do site inteiro vem de
  // src/app/global-not-found.tsx.
  experimental: {
    globalNotFound: true,
    // CSS no <head> do HTML: tira a folha de estilo da lista de pedidos que travam a primeira pintura.
    inlineCss: true,
  },
};

export default nextConfig;
