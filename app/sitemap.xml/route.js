import { NextResponse } from "next/server";
import { getAllBlogSlugs } from "@/services/external/wordpress.server";
import { getPlacesForSitemap } from "@/services/internal/places-sitemap.server";
import {
  buildSitemapXml,
  buildStaticUrls,
  buildPlaceUrls,
  buildBlogUrls,
} from "@/utils/sitemap-builder";

export const revalidate = 3600;

export async function GET() {
  const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
  const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
  const SECURE_KEY = process.env.NEXT_PUBLIC_SECURE_KEY;

  const isProd = APP_URL === "https://www.dos-and-donts.com";

  if (!isProd) {
    return new NextResponse("Not Found", { status: 404 });
  }

  if (!API_URL || !APP_URL) {
    return new NextResponse("Configuration Error", { status: 500 });
  }

  try {
    const [places, blogs] = await Promise.all([
      getPlacesForSitemap({ API_URL, APP_URL, SECURE_KEY }),
      getAllBlogSlugs(),
    ]);

    const staticRoutes = [
      "",
      "about",
      "about-us",
      "what-inspired-us",
      "what-makes-us-different",
      "blog",
      "how-it-works",
      "website-dos-and-donts",
      "privacy-policy",
      "terms-and-conditions",
      "disclaimer",
    ];

    const urlEntries = [
      ...buildStaticUrls(APP_URL, staticRoutes),
      ...buildPlaceUrls(places),
      ...buildBlogUrls(APP_URL, blogs),
    ];

    const sitemap = buildSitemapXml(urlEntries);

    return new NextResponse(sitemap, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Sitemap generation failed:", error);
    return new NextResponse("Error generating sitemap", { status: 500 });
  }
}
