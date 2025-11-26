import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  const image = PlaceHolderImages.find(img => img.id === post.imageId);

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-lg">
      <Link href={post.href} className="group block">
        <div className="overflow-hidden">
          <div className="relative aspect-[3/2] w-full">
            {image && (
              <Image
                src={image.imageUrl}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
        </div>
        <CardHeader>
          <Badge variant="secondary" className="mb-2 w-fit">
            {post.category.title}
          </Badge>
          <CardTitle className="font-headline text-xl leading-snug group-hover:text-accent">
            {post.title}
          </CardTitle>
        </CardHeader>
      </Link>
      <CardFooter className="mt-auto flex items-center text-sm text-muted-foreground">
        <span>{post.author.name}</span>
        <span className="mx-2">·</span>
        <time dateTime={post.datetime}>{post.date}</time>
      </CardFooter>
    </Card>
  );
}
