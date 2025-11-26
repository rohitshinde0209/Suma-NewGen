import Image from 'next/image';
import { posts, categories, tags } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { FeaturedPost } from '@/components/blog/FeaturedPost';
import { PostCard } from '@/components/blog/PostCard';
import { BlogSidebar } from '@/components/layout/BlogSidebar';

export default function Home() {
  const featuredPost = posts[0];
  const recentPosts = posts.slice(1, 5);

  return (
    <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FeaturedPost post={featuredPost} />

          <section className="mt-12">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary md:text-4xl">
              Recent Posts
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <BlogSidebar categories={categories} tags={tags} />
        </div>
      </div>
    </div>
  );
}
