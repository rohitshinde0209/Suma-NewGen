export type Post = {
  id: number;
  title: string;
  href: string;
  description: string;
  date: string;
  datetime: string;
  category: { title: string; href: string };
  author: { name: string; role: string; href: string; };
  imageId: string;
};

export type Category = {
  id: number;
  name: string;
  href: string;
};

export type Tag = {
  id: number;
  name: string;
  href: string;
};
