import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Caixa, dono, telão e QR codes ficam fora do Google pelo <meta name="robots" content="noindex">.
    rules: { userAgent: "*", allow: "/", disallow: "/clube/supabase.sql" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
