import type { NextConfig } from "next";

const noindex = [{ key: "X-Robots-Tag", value: "noindex" }];

const nextConfig: NextConfig = {
  async headers() {
    // Social-preview images are fetched by link unfurlers, not searched.
    // Keep them out of Google's index so they don't use up crawl budget.
    return [
      { source: "/opengraph-image", headers: noindex },
      { source: "/opengraph-image.png", headers: noindex },
      { source: "/:path*/opengraph-image", headers: noindex },
    ];
  },
};

export default nextConfig;
