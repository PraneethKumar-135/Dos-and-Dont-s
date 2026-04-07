
import { getBlogs, getAuthorBySlug } from '@/data/blogs-get';
import BlogList from '@/components/blog/BlogList';

export default async function AuthorArchivePage({ params }) {
  const { slug } = await params;

  const author = await getAuthorBySlug(slug);
  if (!author) return <p className='flex justify-center p-10 semibold text-xl'>Author not found...</p>;

  const { posts, totalPages } = await getBlogs(1, 9, {
    authorId: author.id,
  });

  return (
    <BlogList
      initialPosts={posts}
      totalPages={totalPages}
      author={author}
      authorId={author.id}
      isAuthorPage
    />
  );
}
