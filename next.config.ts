import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statik HTML çıktısı (out/ klasörü)
  output: "export",
  trailingSlash: true,
  images: {
    // output: 'export' ile next/image bileşeninin statik barındırmada çalışması için
    unoptimized: true,
  },
};

export default nextConfig;
