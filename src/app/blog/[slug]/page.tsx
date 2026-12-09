import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getBlogCoverImage, getPostBySlug, getPublishedPosts } from "@/lib/blog";
import { IOS_WAITLIST_PATH, PLAY_STORE_URL } from "@/lib/links";
import styles from "./page.module.css";

const SITE_URL = "https://www.sideby.org";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

function getCoverImage(slug: string, fallback: string): string {
  return fallback !== "/images/sideby-prism-banner.jpg"
    ? fallback
    : getBlogCoverImage(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: "Article not found" };
  }

  const cover = getCoverImage(post.slug, post.image);
  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.date,
      images: [{ url: cover, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [cover],
    },
  };
}

function formatDate(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const cover = getCoverImage(post.slug, post.image);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const relatedPosts = getPublishedPosts().filter((p) => p.slug !== post.slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    dateModified: post.date,
    image: `${SITE_URL}${cover}`,
    mainEntityOfPage: articleUrl,
    author: {
      "@type": "Organization",
      name: "Sideby",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Sideby",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon-512.png`,
      },
    },
  };

  const faqJsonLd =
    post.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.a,
            },
          })),
        }
      : null;

  return (
    <div className="pageShell">
      <Nav />

      <main className={styles.container}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}

        <Link href="/blog" className={styles.backLink}>
          ← Back to all guides
        </Link>

        <article>
          <header className={styles.articleHeader}>
            <div className={styles.metaRow}>
              {post.primaryKeyword && (
                <span className={styles.keywordPill}>{post.primaryKeyword}</span>
              )}
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>· {post.readingTimeMinutes} min read</span>
            </div>
            <h1>{post.title}</h1>
            <p className={styles.deck}>{post.metaDescription}</p>
          </header>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt={post.imageAlt} className={styles.heroImage} />

          <div
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
        </article>

        <section className={styles.ctaCard}>
          <h2>Try Sideby on Google Play</h2>
          <p>
            Post a plan, match with nearby people who share your interest, and
            split the cost before anyone commits. Currently live on Android; iOS
            is in waitlist.
          </p>
          <div className={styles.ctaActions}>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              Get Sideby on Google Play
            </a>
            <Link href={IOS_WAITLIST_PATH} className={styles.secondaryBtn}>
              Reserve username / iOS waitlist
            </Link>
          </div>
        </section>

        {relatedPosts.length > 0 && (
          <section className={styles.relatedSection}>
            <h2>More from Sideby Journal</h2>
            <div className={styles.relatedGrid}>
              {relatedPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className={styles.relatedCard}
                >
                  <h3>{other.title}</h3>
                  <span>Read guide →</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
