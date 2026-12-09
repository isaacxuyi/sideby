"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
import { IOS_WAITLIST_PATH, PLAY_STORE_URL } from "@/lib/links";
import styles from "./BlogExplorer.module.css";

const FILTERS = [
  { key: "all", label: "All guides" },
  { key: "pillar", label: "Core Pillar" },
  { key: "spoke", label: "Playbooks" },
  { key: "standalone", label: "Deep Dives" },
] as const;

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

export default function BlogExplorer({ posts }: { posts: BlogPostMeta[] }) {
  const [filter, setFilter] = useState<string>("all");
  const trackRef = useRef<HTMLDivElement>(null);

  const featured = posts.find((p) => p.type === "pillar") ?? posts[0];
  const filtered =
    filter === "all" ? posts : posts.filter((p) => p.type === filter);

  function scrollCarousel(direction: -1 | 1) {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 310,
      behavior: "smooth",
    });
  }

  return (
    <div className={styles.shell}>
      {/* Section 1: Garcy-inspired Split Showcase */}
      {featured && (
        <section className={styles.heroWrap} aria-label="Featured guide">
          <div className={styles.splitGrid}>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/blog/${featured.slug}`}
                className={styles.photoPanel}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featured.image}
                  alt={featured.imageAlt}
                  className={styles.photoImg}
                />
                <div className={styles.photoOverlay} />
                <span className={styles.floatingPill}>
                  <span className={styles.floatingDot} />
                  Sideby Journal · Featured
                </span>
                <div className={styles.photoCaptionBottom}>
                  <span>{featured.primaryKeyword}</span>
                  <span>{featured.readingTimeMinutes} min read ↗</span>
                </div>
              </Link>
            </motion.div>

            <motion.div
              className={styles.rightStack}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.specCard}>
                <div className={styles.specTop}>
                  <p className={styles.specLead}>{featured.metaDescription}</p>
                  <div className={styles.badgeCluster}>
                    <span className={styles.accentBadge}>2026</span>
                  </div>
                </div>

                <dl className={styles.metaGrid}>
                  <dt className={styles.metaKey}>Topic</dt>
                  <dd className={styles.metaVal}>
                    {featured.primaryKeyword || "Cost Sharing"}
                  </dd>
                  <dt className={styles.metaKey}>Format</dt>
                  <dd className={styles.metaVal}>{featured.type}</dd>
                  <dt className={styles.metaKey}>Read Time</dt>
                  <dd className={styles.metaVal}>
                    {featured.readingTimeMinutes} minutes
                  </dd>
                  <dt className={styles.metaKey}>Published</dt>
                  <dd className={styles.metaVal}>
                    {formatDate(featured.date)}
                  </dd>
                </dl>

                <div>
                  <h1 className={styles.featuredTitle}>{featured.title}</h1>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className={styles.readFeaturedBtn}
                  >
                    Read the guide →
                  </Link>
                </div>
              </div>

              <div className={styles.brandCard}>
                <div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/sideby-logo.png"
                    alt="Sideby"
                    className={styles.brandLogo}
                  />
                  <p className={styles.brandSub}>
                    Live on Google Play · iOS waitlist open
                  </p>
                </div>
                <div className={styles.brandActions}>
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.playPill}
                  >
                    Google Play ↗
                  </a>
                  <Link href={IOS_WAITLIST_PATH} className={styles.waitlistPill}>
                    iOS waitlist
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Section 2: Parloa-inspired Atmospheric Editorial Carousel + Index */}
      <section className={styles.stripSection} aria-label="Editorial guides">
        <div className={styles.stripInner}>
          <div className={styles.stripTop}>
            <div>
              <p className={styles.stripEyebrow}>SIDEBY JOURNAL</p>
              <h2 className={styles.stripHeading}>
                Stories & playbooks for shared living.
              </h2>
            </div>
          </div>

          <div className={styles.controlsRow}>
            <div className={styles.filterGroup} role="tablist">
              {FILTERS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.key}
                  onClick={() => setFilter(item.key)}
                  className={`${styles.filterPill} ${filter === item.key ? styles.filterPillActive : ""}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className={styles.arrowGroup}>
              <button
                type="button"
                aria-label="Scroll guides left"
                className={styles.arrowBtn}
                onClick={() => scrollCarousel(-1)}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Scroll guides right"
                className={styles.arrowBtn}
                onClick={() => scrollCarousel(1)}
              >
                →
              </button>
            </div>
          </div>

          <div ref={trackRef} className={styles.carouselTrack}>
            {filtered.map((post, idx) => (
              <motion.div
                key={post.slug}
                className={styles.carouselItem}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.28),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className={styles.portraitCard}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    className={styles.portraitBg}
                  />
                  <div className={styles.portraitScrim} />

                  <div className={styles.portraitTop}>
                    <p className={styles.portraitExcerpt}>
                      &ldquo;{post.metaDescription}&rdquo;
                    </p>
                  </div>

                  <div className={styles.portraitBottom}>
                    <span className={styles.portraitTag}>
                      {post.categoryLabel}
                    </span>
                    <h3 className={styles.portraitTitle}>{post.title}</h3>
                    <span className={styles.portraitMeta}>
                      {formatDate(post.date)} · {post.readingTimeMinutes} min
                      read →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className={styles.allGrid}>
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={styles.indexCard}
              >
                <span className={styles.indexMeta}>
                  {post.type} · {post.readingTimeMinutes} min read
                </span>
                <h3>{post.title}</h3>
                <p>{post.metaDescription}</p>
                <span className={styles.indexCta}>Read guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
