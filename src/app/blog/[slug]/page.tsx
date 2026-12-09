import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ReadingProgress from "@/components/ReadingProgress";
import { getBlogCoverImage, getPostBySlug, getPublishedPosts } from "@/lib/blog";
import { IOS_WAITLIST_PATH, PLAY_STORE_URL } from "@/lib/links";
import styles from "./page.module.css";

const SITE_URL = "https://www.sideby.org";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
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

  const cover = post.image || getBlogCoverImage(post.slug);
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
    month: "short",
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

  const cover = post.image || getBlogCoverImage(post.slug);
  const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  const relatedPosts = getPublishedPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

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
      <ReadingProgress />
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

        {/* Garcy-inspired Split Header */}
        <header className={styles.splitHeader}>
          <div className={styles.mediaBox}>
            <Link href="/blog" className={styles.backPill}>
              ← Back
            </Link>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover}
              alt={post.imageAlt}
              className={styles.heroImage}
            />
          </div>

          <div className={styles.headerRight}>
            <div className={styles.specPanel}>
              <dl className={styles.metaTable}>
                <dt className={styles.metaKey}>Topic</dt>
                <dd className={styles.metaVal}>
                  {post.primaryKeyword || "Cost sharing"}
                </dd>
                <dt className={styles.metaKey}>Format</dt>
                <dd className={styles.metaVal}>{post.type}</dd>
                <dt className={styles.metaKey}>Published</dt>
                <dd className={styles.metaVal}>{formatDate(post.date)}</dd>
                <dt className={styles.metaKey}>Read Time</dt>
                <dd className={styles.metaVal}>
                  {post.readingTimeMinutes} min read
                </dd>
              </dl>

              <div>
                <h1 className={styles.articleTitle}>{post.title}</h1>
                <p className={styles.deck}>{post.metaDescription}</p>
              </div>
            </div>

            <div className={styles.brandStrip}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sideby-logo.png"
                alt="Sideby"
                className={styles.brandLogo}
              />
              <div className={styles.brandActions}>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  Google Play ↗
                </a>
                <Link href={IOS_WAITLIST_PATH} className={styles.secondaryBtn}>
                  iOS Waitlist
                </Link>
              </div>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <article className={styles.articleBodyWrap}>
          <div
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <section className={styles.ctaCard}>
            <h2>Try Sideby on Google Play</h2>
            <p>
              Post a plan, match with nearby people who share your interest, and
              split the cost before anyone commits. Currently live on Android;
              iOS is in waitlist.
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
        </article>

        {/* Parloa-inspired Related Guides Strip */}
        {relatedPosts.length > 0 && (
          <section className={styles.relatedSection}>
            <div className={styles.relatedHeader}>
              <h2>Continue reading</h2>
              <Link href="/blog" className={styles.relatedAll}>
                All guides →
              </Link>
            </div>
            <div className={styles.relatedGrid}>
              {relatedPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className={styles.relatedCard}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={other.image || getBlogCoverImage(other.slug)}
                    alt={other.imageAlt}
                    className={styles.relatedBg}
                  />
                  <div className={styles.relatedScrim} />
                  <div className={styles.relatedTop}>
                    <span className={styles.relatedTag}>
                      {other.primaryKeyword || other.type}
                    </span>
                  </div>
                  <div className={styles.relatedBottom}>
                    <h3>{other.title}</h3>
                    <span className={styles.relatedRead}>
                      {other.readingTimeMinutes} min read →
                    </span>
                  </div>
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
