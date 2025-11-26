import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Category, Tag } from '@/lib/types';
import { Separator } from '../ui/separator';

type BlogSidebarProps = {
  categories: Category[];
  tags: Tag[];
};

export function BlogSidebar({ categories, tags }: BlogSidebarProps) {
  return (
    <aside className="sticky top-24 space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={category.href}
                  className="text-muted-foreground transition-colors hover:text-accent"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-xl">Tags</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link href={tag.href} key={tag.id}>
                <Badge 
                  variant="secondary"
                  className="cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {tag.name}
                </Badge>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </aside>
  );
}
