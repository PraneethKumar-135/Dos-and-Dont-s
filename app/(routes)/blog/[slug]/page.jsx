import BlogDetail from "@/components/blog/BlogDetail";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_WORDPRESS_BLOGS}/posts?slug=${slug}&_embed`,
    { cache: "no-store" },
  );

  const data = await res.json();
  const post = data[0];

  if (!post) {
    return {
      title: "Blog not found",
      description: "Blog not found",
    };
  }

  const title = post.yoast_head_json.title.replace(/<[^>]+>/g, "");
  const description = post.yoast_head_json.description
    .replace(/<[^>]+>/g, "")
    .trim();

  const canonical = `${process.env.NEXT_PUBLIC_APP_URL}/blog/${slug}`;

  return {
    title,
    description,

    alternates: {
      canonical: canonical,
    },

    openGraph: {
      title,
      description,
      url: canonical,
      type: "article",
    },

    twitter: {
      title,
      description,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_WORDPRESS_BLOGS}/posts?slug=${slug}&_embed`,
    { cache: "no-store" },
  );

  const data = await res.json();
  const post = data[0];

  if (!post) {
    return <h1 className="text-center py-20">Blog not found</h1>;
  }

  return <BlogDetail post={post} />;
}
