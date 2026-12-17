import type { NextConfig } from "next";

const config: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async redirects() {
    const to = (source: string, destination: string) => ({ source: `/:locale(ar|en)${source}`, destination: `/:locale${destination}`, permanent: false });
    return [
      to("/services", "/services/inspection"),
      to("/services/calibration-testing/:path*", "/services/inspection"),
      to("/services/proficiency-testing/:path*", "/services/inspection"),
      to("/services/:slug/:sub", "/services/:slug"),
      to("/industries/:slug", "/industries"),
      to("/contact", "/request-quotation"),
      to("/about/:slug(mission|vision|values|certification-rules|client-rights-obligations|product-certification-process|standards-regulations)", "/about"),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
