export default function robots() {
  return {
    rules: {
      userAgent: "*",
      ...(process.env.SITE_URL ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: (process.env.SITE_URL || "http://localhost:3000") + "/sitemap.xml",
  };
}
