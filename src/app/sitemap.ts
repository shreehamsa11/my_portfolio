import { routes } from "../data/portfolio";
export default function sitemap() {
  return routes.map((r) => ({
    url: (process.env.SITE_URL || "http://localhost:3000") + "/" + r,
  }));
}
