import type { NextConfig } from "next";
import { buildSupabaseImageRemotePatterns } from "./lib/image-url";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  images: {
    remotePatterns: buildSupabaseImageRemotePatterns(process.env.NEXT_PUBLIC_SUPABASE_URL),
  },
  experimental: {
    serverActions: {
      // El dominio acepta imágenes de hasta 5 MiB; se reserva margen para multipart.
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
