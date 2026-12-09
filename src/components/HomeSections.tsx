"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { BlogPostMeta } from "@/lib/blog";
import { IOS_WAITLIST_PATH, PLAY_STORE_URL } from "@/lib/links";
import styles from "./HomeSections.module.css";

type Moment = {
  time: string;
  tag: string;
  pillColor: string;
  title: string;
  body: string;
  savingLabel: string;
  image: string;
  imageAlt: string;
  caption: string;
};

const MOMENTS: Moment[] = [
  {
    time: "06:15",
    tag: "AIRPORT RUN",
    pillColor: "#ffd43b",
    title: "Morning ride, split two ways.",
    body: "Someone three blocks away is catching the same early flight. Pair up before calling the cab and pay half the terminal fare.",
    savingLabel: "Avg. 50% saved vs. solo ride",
    image: "/images/editorial/transit-blur.jpg",
    imageAlt: "Morning commuters moving in warm transit light",
    caption: "06:15 · Matched nearby",
  },
  {
    time: "13:00",
    tag: "SUBSCRIPTIONS",
    pillColor: "#14c8a0",
    title: "Team plans without the waste.",
    body: "Multi-seat AI, design, and creative tools are priced for teams. Fill the spare seat on a compliant duo or team tier with clear monthly terms.",
    savingLabel: "2–4 seats · clear monthly split",
    image: "/images/editorial/team-subscriptions-blur.jpg",
    imageAlt: "People walking together with coffee and phone in directional motion blur",
    caption: "13:00 · Seat claimed",
  },
  {
    time: "18:30",
    tag: "ACTIVITIES",
    pillColor: "#ff6b4a",
    title: "Court booked. Crew ready.",
    body: "Padel courts, cooking classes, and festival bundles cost the same for four as for one. Post your time slot and let nearby people jump in.",
    savingLabel: "Up to 75% off fixed bookings",
    image: "/images/editorial/festival-crowd.jpg",
    imageAlt: "Vibrant festival and concert crowd in motion",
    caption: "18:30 · Custom split rules",
  },
  {
    time: "21:00",
    tag: "FREE POOLS",
    pillColor: "#ff8fd3",
    title: "Not every split is about money.",
    body: "Toggle non-monetary mode for running clubs, museum walks, or spontaneous nights out—find people who actually want the same plan.",
    savingLabel: "Moneyless · pure company",
    image: "/images/editorial/cafe-drinks.jpg",
    imageAlt: "Evening street cafe drinks in motion",
    caption: "21:00 · Just sharing",
  },
];

type BentoItem = {
  num: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  pill: string;
  bg: string;
  fg: string;
  image: string;
  imageAlt: string;
};

const BENTO_ITEMS: BentoItem[] = [
  {
    num: "01",
    title: "Interest-first matching",
    shortDesc: "Start with the plan, not endless swiping.",
    fullDesc:
      "Post the ride, rental, court, or subscription you already want to do. Nearby people who share the exact goal request a spot—turning 'anyone free?' into booked plans.",
    pill: "PLANS FIRST · NEARBY FEED",
    bg: "#ff5a36",
    fg: "#120f0c",
    image: "/images/app-feed.png",
    imageAlt: "Sideby live feed of shared plans and subscriptions",
  },
  {
    num: "02",
    title: "Split configurator",
    shortDesc: "Clear cost, capacity, and rules before anyone commits.",
    fullDesc:
      "Set the total cost, recurring cadence, seat limit, and preferences upfront so nobody has to deal with awkward money texts later.",
    pill: "UPFRONT TERMS",
    bg: "#ffd43b",
    fg: "#120f0c",
    image: "/images/app-configurator.png",
    imageAlt: "Sideby Split Configurator interface",
  },
  {
    num: "03",
    title: "Free & social pools",
    shortDesc: "Share experiences with zero money involved.",
    fullDesc:
      "Switch on non-monetary mode when all you want is company for a run, concert, study sprint, or neighborhood hangout.",
    pill: "ZERO COST · PURE PLAN",
    bg: "#14c8a0",
    fg: "#0c1411",
    image: "/images/app-pool.png",
    imageAlt: "Sideby non-monetary split pool",
  },
  {
    num: "04",
    title: "Neighbor chat",
    shortDesc: "Coordinate handovers and timing in one thread.",
    fullDesc:
      "Message matched participants right inside the split thread—confirm meeting spots, receipts, and timings without handing out your number first.",
    pill: "IN-APP THREADS",
    bg: "#ff8fd3",
    fg: "#120f0c",
    image: "/images/app-chat.png",
    imageAlt: "Sideby neighbor chat for handovers",
  },
  {
    num: "05",
    title: "Trust & history",
    shortDesc: "Profiles, reviews, and verified track records.",
    fullDesc:
      "See completed splits and mutual trust signals before you approve anyone into your pool.",
    pill: "COMMUNITY TRUST",
    bg: "#ebe5d9",
    fg: "#120f0c",
    image: "/images/app-trust.png",
    imageAlt: "Sideby trust score screen",
  },
  {
    num: "06",
    title: "Live on Google Play",
    shortDesc: "Download now on Android. iOS waitlist open.",
    fullDesc:
      "Sideby is officially live on Google Play. Grab the Android app today, or reserve your username on the iOS waitlist.",
    pill: "ANDROID LIVE · IOS SOON",
    bg: "#16120e",
    fg: "#ffffff",
    image: "/images/sideby-prism-banner.jpg",
    imageAlt: "Sideby — better together",
  },
];

export default function HomeSections({ posts }: { posts: BlogPostMeta[] }) {
  const [activeMoment, setActiveMoment] = useState(0);
  const [activeTile, setActiveTile] = useState(0);
  const journalTrackRef = useRef<HTMLDivElement>(null);

  const moment = MOMENTS[activeMoment];

  function scrollJournal(direction: -1 | 1) {
    if (!journalTrackRef.current) return;
    journalTrackRef.current.scrollBy({
      left: direction * 300,
      behavior: "smooth",
    });
  }

  return (
    <div className={styles.sectionsRoot}>
      <div className={styles.heroBridge} aria-hidden="true" />

      {/* Band 1: Interactive Day Timeline with Motion */}
      <section className={styles.timelineSection} aria-label="A day on Sideby">
        <div className={styles.inner}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className={styles.eyebrow}>A DAY ON SIDEBY</p>
            <h2 className={styles.sectionHeading}>
              Watch everyday plans split themselves.
            </h2>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={moment.time}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className={styles.timelineGrid}
            >
              <div>
                <div className={styles.timeRow}>
                  <span className={styles.timeBig}>{moment.time}</span>
                  <span className={styles.stepCounter}>
                    {String(activeMoment + 1).padStart(2, "0")} /{" "}
                    {String(MOMENTS.length).padStart(2, "0")}
                  </span>
                </div>

                <span
                  className={styles.momentBadge}
                  style={{ background: moment.pillColor }}
                >
                  {moment.time} · {moment.tag}
                </span>

                <h3 className={styles.momentTitle}>{moment.title}</h3>
                <p className={styles.momentBody}>{moment.body}</p>
                <span className={styles.momentMeta}>{moment.savingLabel}</span>
              </div>

              <div className={styles.mediaCard}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={moment.image}
                  alt={moment.imageAlt}
                  className={styles.mediaImg}
                />
                <div className={styles.mediaCaption}>
                  <span
                    className={styles.mediaDot}
                    style={{ background: moment.pillColor }}
                  />
                  {moment.caption}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            className={styles.scrubber}
            role="tablist"
            aria-label="Day moments"
          >
            {MOMENTS.map((item, idx) => {
              const isActive = idx === activeMoment;
              return (
                <button
                  key={item.time}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveMoment(idx)}
                  className={`${styles.scrubberBtn} ${isActive ? styles.scrubberBtnActive : ""}`}
                >
                  <div className={styles.scrubberTrack}>
                    <div className={styles.scrubberFill} />
                  </div>
                  <div className={styles.scrubberLabel}>
                    <span>{item.time}</span>
                    <span>{item.tag}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 2: Color-Coded Interactive Feature Bento */}
      <section className={styles.bentoSection} aria-label="Sideby features">
        <div className={styles.inner}>
          <div className={styles.bentoHeader}>
            <div>
              <p className={styles.eyebrow}>FEATURES</p>
              <h2 className={styles.sectionHeading}>
                Everything, split-ready.
              </h2>
            </div>
            <p className={styles.bentoHint}>
              Six tools on one shared feed. Tap any tile to preview how it
              works inside Sideby.
            </p>
          </div>

          <div className={styles.bentoGrid}>
            {BENTO_ITEMS.map((item, idx) => {
              const isExpanded = idx === activeTile;
              return (
                <motion.button
                  layout
                  key={item.num}
                  type="button"
                  onClick={() => setActiveTile(idx)}
                  aria-expanded={isExpanded}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`${styles.bentoTile} ${isExpanded ? styles.bentoTileActive : ""}`}
                  style={{ background: item.bg, color: item.fg }}
                >
                  <div className={styles.bentoContent}>
                    <span className={styles.bentoNum}>{item.num}</span>
                    <div>
                      <h3 className={styles.bentoTitle}>{item.title}</h3>
                      <p className={styles.bentoDesc}>
                        {isExpanded ? item.fullDesc : item.shortDesc}
                      </p>
                    </div>
                    {isExpanded && (
                      <span className={styles.bentoPill}>{item.pill}</span>
                    )}
                  </div>

                  {isExpanded && (
                    <div className={styles.bentoMedia}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.imageAlt} />
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 3: Parloa-inspired Editorial Journal Carousel */}
      {posts.length > 0 && (
        <section
          className={styles.journalCarouselSection}
          aria-label="Sideby Journal"
        >
          <div className={styles.inner}>
            <div className={styles.journalHeaderRow}>
              <div>
                <p className={styles.eyebrow}>SIDEBY JOURNAL</p>
                <h2 className={styles.journalTitleDark}>
                  Guides to splitting costs &amp; finding your crew.
                </h2>
              </div>

              <div className={styles.carouselControls}>
                <button
                  type="button"
                  aria-label="Previous articles"
                  className={styles.circleBtn}
                  onClick={() => scrollJournal(-1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next articles"
                  className={styles.circleBtn}
                  onClick={() => scrollJournal(1)}
                >
                  →
                </button>
                <Link href="/blog" className={styles.journalAllPill}>
                  All guides
                </Link>
              </div>
            </div>

            <div ref={journalTrackRef} className={styles.carouselTrack}>
              {posts.map((post, idx) => (
                <motion.div
                  key={post.slug}
                  className={styles.carouselItem}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className={styles.editorialCard}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.image}
                      alt={post.imageAlt}
                      className={styles.editorialBg}
                    />
                    <div className={styles.editorialScrim} />

                    <div className={styles.editorialTop}>
                      <p className={styles.editorialQuote}>
                        &ldquo;{post.metaDescription}&rdquo;
                      </p>
                    </div>

                    <div className={styles.editorialBottom}>
                      <span className={styles.editorialTag}>
                        {post.categoryLabel}
                      </span>
                      <h3 className={styles.editorialCardTitle}>
                        {post.title}
                      </h3>
                      <span className={styles.editorialMeta}>
                        {post.readingTimeMinutes} min read →
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Band 4: Garcy-inspired Split Store Showcase */}
      <section className={styles.storeSection} aria-label="Download Sideby">
        <div className={styles.inner}>
          <div className={styles.storeSplit}>
            <div className={styles.storePhotoCard}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/sideby-prism-banner.jpg"
                alt="Sideby — better together"
              />
              <span className={styles.storePhotoBadge}>
                Live on Google Play
              </span>
            </div>

            <div className={styles.storeRightStack}>
              <div className={styles.storeInfoCard}>
                <dl className={styles.storeSpecGrid}>
                  <dt className={styles.specK}>Android</dt>
                  <dd className={styles.specV}>Available on Google Play</dd>
                  <dt className={styles.specK}>iOS</dt>
                  <dd className={styles.specV}>Pre-launch waitlist open</dd>
                  <dt className={styles.specK}>Split Types</dt>
                  <dd className={styles.specV}>Paid &amp; non-monetary</dd>
                </dl>

                <div>
                  <h3>Better together, right now.</h3>
                  <p>
                    Download Sideby on Google Play to browse nearby splits or
                    post your own plan. On iPhone? Claim your username on the
                    waitlist.
                  </p>
                </div>

                <div className={styles.storeActions}>
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.playBtn}
                  >
                    Get Sideby on Google Play
                  </a>
                  <Link href={IOS_WAITLIST_PATH} className={styles.waitlistBtn}>
                    Join iOS Waitlist
                  </Link>
                </div>
              </div>

              <div className={styles.storeMarkCard}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sideby-logo.png"
                  alt="Sideby"
                  className={styles.storeMarkLogo}
                />
                <span className={styles.storeMarkTag}>
                  Side by better together
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
