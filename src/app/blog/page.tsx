import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getBlogCoverImage, getPublishedPosts } from "@/lib/blog";
import { IOS_WAITLIST_PATH, PLAY_STORE_URL } from "@/lib/links";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Blog — Cost Sharing & Activity Partner Guides",
  description:
    "Practical guides on cost sharing, group buying, splitting subscriptions, and finding reliable activity partners nearby with Sideby.",
  openGraph: {
    title: "Sideby Blog — Cost Sharing & Activity Partner Guides",
    description:
      "Practical guides on cost sharing, group buying, splitting subscriptions, and finding reliable activity partners nearby.",
    url: "https://www.sideby.org/blog",
    images: [{ url: "/images/sideby-prism-banner.jpg" }],
    type: "website",
  },
};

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

export default function BlogIndexPage() {
  const posts = getPublishedPosts();

  return (
    <div className="pageShell">
      <Nav />

      <main className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Sideby Journal</span>
          <h1>Guides to sharing costs and doing more together.</h1>
          <p className={styles.lead}>
            Playbooks for splitting everyday experiences, group buying, and
            finding nearby people who want the same plan.
          </p>
        </header>

        {posts.length === 0 ? (
          <div className={styles.emptyState}>
            New guides are on the way. Check back soon.
          </div>
        ) : (
          <div className={styles.grid}>
            {posts.map((post, index) => {
              const cover = getBlogCoverImage(post.slug);
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className={`${styles.card} ${index === 0 ? styles.cardFeatured : ""}`}
                >
                  <div className={styles.imageWrap}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cover}
                      alt={post.imageAlt}
                      className={styles.coverImg}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <div className={styles.metaRow}>
                      {post.primaryKeyword && (
                        <span className={styles.tag}>{post.primaryKeyword}</span>
                      )}
                      <span>{formatDate(post.date)}</span>
                      <span>· {post.readingTimeMinutes} min read</span>
                    </div>
                    <h2 className={styles.cardTitle}>{post.title}</h2>
                    <p className={styles.cardDesc}>{post.metaDescription}</p>
                    <span className={styles.readMore}>Read guide →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        <section className={styles.ctaBanner}>
          <div className={styles.ctaText}>
            <h2>Ready to split your next plan?</h2>
            <p>
              Sideby is live now on Google Play. Post what you want to do,
              match with nearby people, and split the cost clearly.
            </p>
          </div>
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
              Join iOS Waitlist
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
