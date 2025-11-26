import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

type FeaturedPostProps = {
  post: Post;
};

export function FeaturedPost({ post }: FeaturedPostProps) {
  const image = PlaceHolderImages.find(img => img.id === post.imageId);

  return (
    <article className="group relative overflow-hidden rounded-lg shadow-lg transition-shadow hover:shadow-xl">
      <Link href={post.href}>
        <div className="relative h-64 w-full md:h-80 lg:h-96">
          {image && (
            <Image
              src={image.imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={image.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        </div>
        <div className="absolute bottom-0 w-full p-6 text-white md:p-8">
          <Badge
            variant="default"
            className="mb-2 bg-accent text-accent-foreground"
          >
            {post.category.title}
          </Badge>
          <h1 className="font-headline text-2xl font-bold leading-tight md:text-3xl lg:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex items-center text-sm opacity-90">
            <span>{post.author.name}</span>
            <span className="mx-2">·</span>
            <time dateTime={post.datetime}>{post.date}</time>
          </div>
          <p className="mt-2 hidden max-w-2xl md:block lg:text-lg">
            {post.description}
          </p>
          <div className="mt-4 flex items-center text-accent transition-transform duration-300 group-hover:translate-x-1">
            Read more <ArrowRight className="ml-2 h-4 w-4" />
          </div>
        </div>
      </Link>
    </article>
  );
}
