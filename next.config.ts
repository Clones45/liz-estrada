import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Canonical URL convention: https + www + no trailing slash.
  trailingSlash: false,
  async redirects() {
    return [
      // non-www → www in a single permanent hop (308).
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "lizestrada.com",
          },
        ],
        destination: "https://www.lizestrada.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
