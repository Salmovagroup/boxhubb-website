/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    // Old WordPress URLs on boxhubb.com, sent to their new homes so existing links and rankings carry over.
    return [
      { source: "/movers-and-packers-london", destination: "/house-removals-london", permanent: true },
      { source: "/suitcase-luggage-storage", destination: "/luggage-storage-london", permanent: true },
      { source: "/office-storage", destination: "/business-storage-london", permanent: true },
      { source: "/about-us", destination: "/who-we-are", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/booking", destination: "/get-a-quote", permanent: true },
      { source: "/hello-world", destination: "/blog", permanent: true },
      { source: "/crm", destination: "/login", permanent: false },
    ];
  },
};

export default nextConfig;
