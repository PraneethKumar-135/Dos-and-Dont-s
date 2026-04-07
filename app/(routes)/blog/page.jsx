import { getBlogs } from "@/data/blogs-get";
import BlogList from "@/components/blog/BlogList";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.blogs;
export default async function BlogPage() {
  const { posts, totalPages } = await getBlogs(1, 9);
  return <BlogList initialPosts={posts} totalPages={totalPages} />;
}
