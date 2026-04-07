export function escapeXml(value = "") {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildUrlEntry(url, lastModified) {
  const safeUrl = escapeXml(url);

  let lastmodTag = "";
  if (lastModified) {
    const date = new Date(lastModified);
    if (!isNaN(date.getTime())) {
      lastmodTag = `<lastmod>${date.toISOString()}</lastmod>`;
    }
  }

  return `
    <url>
      <loc>${safeUrl}</loc>
      ${lastmodTag}
    </url>`;
}

export function buildSitemapXml(urlEntries) {
  return `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${urlEntries.join("")}
  </urlset>`;
}

export function buildStaticUrls(APP_URL, routes) {
  return routes.map((path) => {
    const url = path ? `${APP_URL}/${path}` : APP_URL;
    return buildUrlEntry(url);
  });
}

export function buildPlaceUrls(places) {
  return places
    .filter((p) => p?.full_URL)
    .map((p) => buildUrlEntry(p.full_URL, p.updatedDate));
}

export function buildBlogUrls(APP_URL, blogs) {
  return blogs
    .filter((b) => b?.slug)
    .map((b) => buildUrlEntry(`${APP_URL}/blog/${b.slug}`, b.modified));
}
