import fs from "node:fs";
import path from "node:path";
import type { ComponentType } from "react";

// Blog posts are MDX files in content/blog. The file name is the URL slug:
// content/blog/my-post.mdx → /blog/my-post. Each file exports a `metadata`
// object (see BlogMeta). This module only runs at build time (static export).

export type BlogMeta = {
  title: string;
  excerpt: string;
  /** Publish date, YYYY-MM-DD. Posts dated in the future are not built. */
  date: string;
  category: string;
  author: string;
  /** Optional slug from app/case-studies/data.ts to show a related case study. */
  caseStudy?: string;
  /** Set to true to keep a post out of the site while it's being written. */
  draft?: boolean;
};

export type BlogPost = BlogMeta & {
  slug: string;
  readTime: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function readTimeFor(source: string) {
  const words = source
    .replace(/export const metadata = \{[\s\S]*?\n\};?/, "")
    .split(/\s+/)
    .filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

async function loadMeta(slug: string): Promise<BlogMeta> {
  const mod = await import(`@/content/blog/${slug}.mdx`);
  return mod.metadata as BlogMeta;
}

function isPublished(meta: BlogMeta) {
  if (meta.draft) return false;
  const today = new Date().toISOString().slice(0, 10);
  return meta.date <= today;
}

export async function getAllPosts(): Promise<BlogPost[]> {
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
  const posts = await Promise.all(
    files.map(async (file) => {
      const slug = file.replace(/\.mdx$/, "");
      const source = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const meta = await loadMeta(slug);
      return { ...meta, slug, readTime: readTimeFor(source) };
    }),
  );
  return posts
    .filter(isPublished)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export async function getPost(
  slug: string,
): Promise<{ post: BlogPost; Content: ComponentType } | null> {
  const post = (await getAllPosts()).find((p) => p.slug === slug);
  if (!post) return null;
  const mod = await import(`@/content/blog/${slug}.mdx`);
  return { post, Content: mod.default };
}
