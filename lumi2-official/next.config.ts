import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    // 未対応の言語や未知のパスは /ja 配下に渡し、日本語の 404 ページで受ける
    return {
      beforeFiles: [],
      afterFiles: [
        {
          source: "/:first((?!(?:ja|ko|en|_next)(?:/|$))[^/]+)/:rest*",
          destination: "/ja/:first/:rest*",
        },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [{ source: "/", destination: "/ja", permanent: false }];
  },
};

export default nextConfig;
