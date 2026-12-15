import type { NextConfig } from "next";

/** Reserved JSM area: encrypted static pages in public/reserved/jsm, opened with a password. */
const reservedPages = ["/reserved/jsm"];
/** Every summary page, present and future: /reserved/jsm/summary/<code> -> its index.html */
const summaryRewrite = { source: "/reserved/jsm/summary/:code", destination: "/reserved/jsm/summary/:code/index.html" };

const nextConfig: NextConfig = {
  async rewrites() {
    return [...reservedPages.map((source) => ({ source, destination: `${source}/index.html` })), summaryRewrite];
  },
  async redirects() {
    return [{ source: "/riservato/jsm", destination: "/reserved/jsm", permanent: true }];
  },
  async headers() {
    return [{ source: "/reserved/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
