export const BLOG_THEME_KEY = "helixgrowth.blog-theme";

export type BlogTheme = "dark" | "light";

export function isBlogPath(pathname: string) {
  return pathname === "/blog" || pathname.startsWith("/blog/");
}

export function parseBlogTheme(value: string | null): BlogTheme {
  return value === "light" ? "light" : "dark";
}

export function readBlogTheme(): BlogTheme {
  try {
    return parseBlogTheme(localStorage.getItem(BLOG_THEME_KEY));
  } catch {
    return "dark";
  }
}

export function applyBlogTheme(pathname: string, theme?: BlogTheme) {
  const root = document.documentElement;
  if (!isBlogPath(pathname)) {
    delete root.dataset.blog;
    delete root.dataset.theme;
    return null;
  }
  const next = theme ?? readBlogTheme();
  root.dataset.blog = "";
  root.dataset.theme = next;
  return next;
}

export function storeBlogTheme(theme: BlogTheme) {
  try {
    localStorage.setItem(BLOG_THEME_KEY, theme);
  } catch {
    /* The page still switches for this visit. */
  }
}
