export async function getPlacesForSitemap({ API_URL, APP_URL, SECURE_KEY }) {
  const res = await fetch(`${API_URL}/SiteMap/api/SiteMap`, {
    headers: {
      "X-SECURE-API": SECURE_KEY ?? "",
      Origin: APP_URL,
    },
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`Backend sitemap fetch failed: ${res.status}`);
  }

  const data = await res.json();

  return Array.isArray(data) ? data : data?.places || [];
}
