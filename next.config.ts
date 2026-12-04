import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The Koolidele page was merged into the landing page.
      { source: "/koolidele", destination: "/", permanent: true },
      // Audiolahendused was renamed IP-kõlarid when the analog speakers
      // and amplifiers got categories of their own.
      {
        source: "/tooted/audiolahendused/:toode*",
        destination: "/tooted/ip-kolarid/:toode*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
