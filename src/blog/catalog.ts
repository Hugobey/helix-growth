import { slugify, type Post } from "./parse.ts";

/** Essays shown in a category row on the full index. */
export const CATEGORY_PREVIEW = 3;

/** Essays on one page of a category archive. One per page so the pager is real with the current catalog. */
export const CATEGORY_PAGE_SIZE = 1;

export type BlogCategory = {
  name: string;
  slug: string;
  posts: Post[];
};

export function blogCategories(posts: Post[]): BlogCategory[] {
  const groups = new Map<string, Post[]>();
  for (const post of posts) {
    const list = groups.get(post.category);
    if (list) list.push(post);
    else groups.set(post.category, [post]);
  }
  return [...groups.entries()]
    .map(([name, items]) => ({
      name,
      slug: slugify(name),
      posts: [...items].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1)),
    }))
    .sort((a, b) => (a.posts[0].datePublished < b.posts[0].datePublished ? 1 : -1));
}

export function categoryPage(posts: Post[], page: number, size = CATEGORY_PAGE_SIZE) {
  const pages = Math.max(1, Math.ceil(posts.length / size));
  const current = Number.isFinite(page) ? Math.min(pages, Math.max(1, Math.trunc(page))) : 1;
  const start = (current - 1) * size;
  return { posts: posts.slice(start, start + size), page: current, pages };
}

export function blogHref(category?: string, page?: number) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (category && page && page > 1) params.set("page", String(page));
  const text = params.toString();
  return text ? `/blog?${text}` : "/blog";
}
