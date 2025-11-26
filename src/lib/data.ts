import type { Post, Category, Tag } from './types';

export const posts: Post[] = [
  {
    id: 1,
    title: 'The Future of Web Development: Trends to Watch in 2025',
    href: '#',
    description:
      'Explore the upcoming trends in web development, from AI-powered tools to the evolution of JavaScript frameworks. Stay ahead of the curve and see what the future holds for developers.',
    date: 'Sep 5, 2023',
    datetime: '2023-09-05',
    category: { title: 'Web Development', href: '#' },
    author: {
      name: 'Alex Johnson',
      role: 'Lead Developer',
      href: '#',
    },
    imageId: 'featured-post'
  },
  {
    id: 2,
    title: 'A Deep Dive into React Server Components',
    href: '#',
    description: 'Understand the power of React Server Components and how they can revolutionize your Next.js applications by improving performance and reducing bundle sizes.',
    date: 'Aug 28, 2023',
    datetime: '2023-08-28',
    category: { title: 'Frameworks', href: '#' },
    author: {
      name: 'Samantha Carter',
      role: 'Frontend Engineer',
      href: '#',
    },
    imageId: 'post-1'
  },
  {
    id: 3,
    title: 'UI/UX Design Principles for Modern Web Apps',
    href: '#',
    description: 'Learn the fundamental principles of UI/UX design that will make your applications not only beautiful but also intuitive and user-friendly.',
    date: 'Aug 15, 2023',
    datetime: '2023-08-15',
    category: { title: 'Design', href: '#' },
    author: {
      name: 'Michael Chen',
      role: 'UX Designer',
      href: '#',
    },
    imageId: 'post-2'
  },
  {
    id: 4,
    title: 'Mastering TypeScript for Large-Scale Applications',
    href: '#',
    description: 'Discover advanced TypeScript patterns and best practices for building maintainable and scalable applications with confidence.',
    date: 'Jul 30, 2023',
    datetime: '2023-07-30',
    category: { title: 'Web Development', href: '#' },
    author: {
      name: 'Emily White',
      role: 'Software Architect',
      href: '#',
    },
    imageId: 'post-3'
  },
  {
    id: 5,
    title: 'The Rise of AI in Content Creation',
    href: '#',
    description: 'Explore how artificial intelligence is changing the game for content creators, from automated writing to generative art.',
    date: 'Jul 21, 2023',
    datetime: '2023-07-21',
    category: { title: 'Technology', href: '#' },
    author: {
      name: 'David Lee',
      role: 'Tech Journalist',
      href: '#',
    },
    imageId: 'post-4'
  },
];

export const categories: Category[] = [
  { id: 1, name: 'Web Development', href: '#' },
  { id: 2, name: 'Frameworks', href: '#' },
  { id: 3, name: 'Design', href: '#' },
  { id: 4, name: 'Technology', href: '#' },
  { id: 5, name: 'Productivity', href: '#' },
];

export const tags: Tag[] = [
  { id: 1, name: 'React', href: '#' },
  { id: 2, name: 'Next.js', href: '#' },
  { id: 3, name: 'TypeScript', href: '#' },
  { id: 4, name: 'UI/UX', href: '#' },
  { id: 5, name: 'AI', href: '#' },
  { id: 6, name: 'Performance', href: '#' },
  { id: 7, name: 'CSS', href: '#' },
];
