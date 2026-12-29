/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // 301/308 : le domaine .com (doublon) redirige vers le domaine officiel .fr,
    // en conservant le chemin demande. Evite le contenu duplique pour le SEO.
    const comHosts = ["statim-management.com", "www.statim-management.com"];
    return comHosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: "https://www.statim-management.fr/:path*",
      permanent: true,
    }));
  },
};
module.exports = nextConfig;
