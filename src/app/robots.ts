import type { MetadataRoute } from "next";
import { SITE } from "@/site/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // L'espace équipe n'a rien à faire dans un moteur de recherche.
        disallow: [
          "/accueil",
          "/acces",
          "/qui-es-tu",
          "/calendrier",
          "/equipe",
          "/mon-espace",
          "/taches",
          "/reglages",
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
