import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import { PLAY_STORE_URL } from "./links";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type BlogFaq = {
  q: string;
  a: string;
};

export type BlogPostMeta = {
  title: string;
  metaTitle: string;
  metaDescription: string;
  slug: string;
  type: string;
  categoryLabel: string;
  primaryKeyword: string;
  date: string;
  draft: boolean;
  image: string;
  imageAlt: string;
  readingTimeMinutes: number;
  faq: BlogFaq[];
};

export type BlogPost = BlogPostMeta & {
  contentHtml: string;
  rawContent: string;
};

const INTERNAL_LINK_TARGETS: Record<string, string> = {
  "the ultimate guide to cost sharing & finding activity partners in 2026":
    "guide-to-cost-sharing-activity-partners",
  "how to find a travel buddy to split costs safely":
    "find-travel-buddy-split-costs",
  "how to find event & hobby partners near you":
    "find-event-concert-hobby-partners",
  "7 everyday experiences & subscriptions you should split":
    "group-buying-everyday-experiences-subscriptions",
  "best apps to make friends with similar interests & split expenses":
    "best-apps-make-friends-similar-interests-split-expenses",
  "best apps to make friends with same interests & split expenses":
    "best-apps-make-friends-similar-interests-split-expenses",
};

const EDITORIAL_COVERS: Record<string, string> = {
  "guide-to-cost-sharing-activity-partners":
    "/images/editorial/golden-walk.jpg",
  "find-travel-buddy-split-costs": "/images/editorial/transit-blur.jpg",
  "find-event-concert-hobby-partners": "/images/editorial/festival-crowd.jpg",
  "group-buying-everyday-experiences-subscriptions":
    "/images/editorial/cafe-drinks.jpg",
  "best-apps-make-friends-similar-interests-split-expenses":
    "/images/editorial/city-welcome.jpg",
  "cost-sharing": "/images/editorial/forest-motion.jpg",
};

const CATEGORY_LABELS: Record<string, string> = {
  "guide-to-cost-sharing-activity-partners": "Core Guide",
  "find-travel-buddy-split-costs": "Travel",
  "find-event-concert-hobby-partners": "Events & Hobbies",
  "group-buying-everyday-experiences-subscriptions": "Group Buying",
  "best-apps-make-friends-similar-interests-split-expenses": "App Guide",
  "cost-sharing": "Cost Sharing",
};

export function getBlogCoverImage(slug: string): string {
  return EDITORIAL_COVERS[slug] ?? "/images/editorial/golden-walk.jpg";
}

function estimateReadingTime(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && value.trim()) return value.slice(0, 10);
  return "2026-12-09";
}

function readAllRawPosts(): Array<{ meta: BlogPostMeta; body: string }> {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs
    .readdirSync(BLOG_DIR)
    .filter(
      (file) => file.endsWith(".md") && file.toLowerCase() !== "readme.md"
    );

  return files.map((file) => {
    const fullPath = path.join(BLOG_DIR, file);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const slug =
      typeof data.slug === "string" && data.slug.trim()
        ? data.slug.trim()
        : file.replace(/\.md$/, "");

    const faq: BlogFaq[] = Array.isArray(data.faq)
      ? data.faq
          .filter(
            (item): item is { q: string; a: string } =>
              Boolean(item) &&
              typeof item.q === "string" &&
              typeof item.a === "string"
          )
          .map((item) => ({ q: item.q, a: item.a }))
      : [];

    const meta: BlogPostMeta = {
      title: String(data.title ?? slug),
      metaTitle: String(data.metaTitle ?? data.title ?? slug),
      metaDescription: String(data.metaDescription ?? ""),
      slug,
      type: String(data.type ?? "article"),
      categoryLabel: CATEGORY_LABELS[slug] ?? "Guide",
      primaryKeyword: String(data.primaryKeyword ?? ""),
      date: normalizeDate(data.date),
      draft: Boolean(data.draft),
      image:
        typeof data.image === "string" && data.image.trim()
          ? data.image.trim()
          : getBlogCoverImage(slug),
      imageAlt: String(
        data.imageAlt ?? "Sideby — share costs and experiences together"
      ),
      readingTimeMinutes: estimateReadingTime(content),
      faq,
    };

    return { meta, body: content };
  });
}

function resolvePlaceholders(
  markdown: string,
  publishedSlugs: Set<string>
): string {
  const withInternalLinks = markdown.replace(
    /\[Internal Link:\s*([^\]]+)\]/gi,
    (_match, rawTitle: string) => {
      const title = rawTitle.trim();
      const targetSlug = INTERNAL_LINK_TARGETS[title.toLowerCase()];
      if (targetSlug && publishedSlugs.has(targetSlug)) {
        return `[${title}](/blog/${targetSlug})`;
      }
      return title;
    }
  );

  return withInternalLinks.replace(
    /\[Download Sideby on the App Store or Google Play\]\(https:\/\/sideby\.org\)/gi,
    `[Get Sideby on Google Play](${PLAY_STORE_URL})`
  );
}

export function getPublishedPosts(): BlogPostMeta[] {
  return readAllRawPosts()
    .map((entry) => entry.meta)
    .filter((post) => !post.draft)
    .sort((a, b) => {
      if (a.type === "pillar" && b.type !== "pillar") return -1;
      if (b.type === "pillar" && a.type !== "pillar") return 1;
      return a.date < b.date ? 1 : -1;
    });
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const all = readAllRawPosts();
  const publishedSlugs = new Set(
    all.filter((p) => !p.meta.draft).map((p) => p.meta.slug)
  );
  const found = all.find((p) => p.meta.slug === slug && !p.meta.draft);
  if (!found) return null;

  const resolvedMarkdown = resolvePlaceholders(found.body, publishedSlugs);
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeStringify)
    .process(resolvedMarkdown);

  return {
    ...found.meta,
    rawContent: resolvedMarkdown,
    contentHtml: processed.toString(),
  };
}
