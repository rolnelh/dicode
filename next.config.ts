// Les réglages de Next.js : formats d'images, et redirections des anciennes adresses vers les nouvelles.
import type { NextConfig } from "next";
const config: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  // Anciennes adresses : redirigées pour toujours vers la nouvelle.
  async redirects() {
    return [
      {
        source: "/services/creation-site-web-cotonou",
        destination: "/services/creation-site-web",
        permanent: true,
      },
    ];
  },
};
export default config;
