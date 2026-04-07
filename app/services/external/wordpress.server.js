const WP_API = process.env.NEXT_PUBLIC_WORDPRESS_BLOGS;

if (!WP_API) {
  console.warn("WordPress API URL not configured");
}

export async function getAllBlogSlugs() {
  if (!WP_API) return [];

  const perPage = 100;
  let page = 1;
  let allPosts = [];

  try {
    while (true) {
      const res = await fetch(
        `${WP_API}/posts?per_page=${perPage}&page=${page}&_fields=slug,modified`,
        { next: { revalidate: 3600 } },
      );

      if (!res.ok) break;

      const posts = await res.json();
      if (!posts.length) break;

      allPosts.push(...posts);
      page++;
    }

    return allPosts;
  } catch (err) {
    console.error("WordPress sitemap fetch failed:", err);
    return [];
  }
}
