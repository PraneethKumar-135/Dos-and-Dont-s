
const WP_API = process.env.NEXT_PUBLIC_WORDPRESS_BLOGS;

export async function getBlogs(
  page = 1,
  perPage = 9,
  {
    authorId = null,
    categoryId = null,
    search = '',
  } = {}
) {
  const params = new URLSearchParams({
    page,
    per_page: perPage,
    _embed: 'true',
  });

  if (authorId) params.append('author', authorId);
  if (categoryId) params.append('categories', categoryId);
   if (search) {
    params.append('search', search);
    params.append('title_only', 'true');
  }

  const res = await fetch(`${WP_API}/posts?${params.toString()}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    throw new Error('Failed to fetch blogs');
  }
  return {
    posts: await res.json(),
    totalPages: Number(res.headers.get('X-WP-TotalPages')),
  };
}

export async function getBlogBySlug(slug) {
  const res = await fetch(
    `${WP_API}/posts?slug=${slug}&_embed`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch blog');
  }

  const data = await res.json();
  return data[0];
}

export async function getAuthorBySlug(slug) {
  const res = await fetch(
    `${WP_API}/users?slug=${slug}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) return null;

  const users = await res.json();
  return users.length ? users[0] : null;
}

export async function getCategoryBySlug(slug) {
  const res = await fetch(
    `${WP_API}/categories?slug=${slug}`,
    { next: { revalidate: 60 } }
  );

  if (!res.ok) return null;

  const cats = await res.json();
  return cats.length ? cats[0] : null;
}
