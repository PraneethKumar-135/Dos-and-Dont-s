export default function robots() {
  const APP_URL = process.env.NEXT_PUBLIC_APP_URL;
  const isProd = APP_URL === "https://www.dos-and-donts.com";

  if (!isProd) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: `${APP_URL}/sitemap.xml`,
  };
}
