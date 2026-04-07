import { getBlogs, getCategoryBySlug } from '@/data/blogs-get';
import BlogList from '@/components/blog/BlogList';

export default async function CategoryArchivePage({ params }) {
  const { slug } = await params;

  const category = await getCategoryBySlug(slug);
  if (!category) return <p className='flex justify-center p-10 semibold text-xl'>Category not found</p>;

  const PER_PAGE = 9;

  const { posts, totalPages } = await getBlogs(1, PER_PAGE, {
    categoryId: category.id,
  });

  return (
    <BlogList
      initialPosts={posts}
      totalPages={totalPages}
      isCategoryPage
      category={category}
      categoryId={category.id}
    />
  );
}
