import type { NextConfig } from "next";

// Cloudflare Worker(정적 파일만 제공)에 올리기 위해 정적 HTML로 내보낸다.
// 이미지 최적화는 Next 서버가 있어야 동작하므로 끈다.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
