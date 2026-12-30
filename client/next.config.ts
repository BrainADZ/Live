import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Some browsers have cached the previous permanent redirect to -landing.
    // Serve those requests directly to avoid a redirect loop.
    return [
      { source: "/smart-board-for-teaching-landing/:path*", destination: "/smart-board-for-teaching/:path*" },
    ];
  },
  async redirects() {
    return [
      { source: "/d-model-floor-mount-digital-kiosk-landing/:path*", destination: "/d-model-floor-mount-digital-kiosk/:path*", permanent: true },
      { source: "/self-ordering-kiosk-landing/:path*", destination: "/self-ordering-kiosk/:path*", permanent: true },
      { source: "/contact", destination: "/contact-us", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      {
        source: "/services/software-services",
        destination: "/software-services",
        permanent: true,
      },
      {
        source: "/services/:path*",
        destination: "/software-services/:path*",
        permanent: true,
      },
      {
        source: "/products/digital-signage-products",
        destination: "/digital-signage-products",
        permanent: true,
      },
      { source: "/faqs", destination: "/contact-us", permanent: true },
      { source: "/terms", destination: "/terms-and-conditions", permanent: true },
      {
        source: "/privacy-choices",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/consumer-health-privacy",
        destination: "/contact-us",
        permanent: true,
      },
      {
        source: "/unsubscribe",
        destination: "/contact-us",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
