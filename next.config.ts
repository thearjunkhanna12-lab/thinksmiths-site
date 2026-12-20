import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Route types are regenerated during the build-out; re-enable once every
  // route in `content/site.ts` exists.
  typedRoutes: false,

  // Addresses printed as QR codes in the book and kits. The /go/ address must
  // never change; point it somewhere new by editing the destination. Temporary
  // redirects on purpose, so browsers do not remember an old destination.
  async redirects() {
    return [
      { source: "/go/book", destination: "/mira-wonders", permanent: false },
      { source: "/go/mira", destination: "/mira/build", permanent: false },
      { source: "/go/lab", destination: "/lab", permanent: false },
      { source: "/go/kit", destination: "/kits", permanent: false },
      { source: "/go/challenges", destination: "/lab/challenges", permanent: false },
    ];
  },
};

export default nextConfig;
