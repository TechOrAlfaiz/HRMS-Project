import type { NextConfig } from "next";
import path from "path";

const backendUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5056';

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${backendUrl}/api/:path*`, // Proxy to Backend REST API
      },
      {
        source: '/auth/:path*',
        destination: `${backendUrl}/auth/:path*`, // Proxy to Backend Auth REST endpoints
      },
      {
        source: '/graphql',
        destination: `${backendUrl}/graphql`, // Proxy to Backend GraphQL
      }
    ]
  }
};

export default nextConfig;
