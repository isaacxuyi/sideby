import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import HeroBackground from "@/components/HeroBackground";
import FloatingChips from "@/components/FloatingChips";
import ActiveUsersBadge from "@/components/ActiveUsersBadge";
import HomeSections from "@/components/HomeSections";
import { getPublishedPosts } from "@/lib/blog";
import { PLAY_STORE_URL } from "@/lib/links";
import styles from "./page.module.css";

export default function HomePage() {
  const posts = getPublishedPosts();

  return (
    <>
      <HeroBackground />

      <section className={styles.hero}>
        <FloatingChips />
        <Nav variant="home" />

        <div className={styles.heroBody}>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1>
                Share the cost.
                <br />
                Keep the experience.
              </h1>
            </div>

            <div className={styles.heroCta}>
              <div className={styles.heroCtaActions}>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.startBtn}
                >
                  <span className={styles.startDot} />
                  Get on Google Play
                </a>
                <Link href="/join" className={styles.waitlistPill}>
                  Join iOS waitlist →
                </Link>
              </div>
              <ActiveUsersBadge />
              <p>
                Side by better together.
                <br />
                Split the price tag without compromising on what matters most.
              </p>
            </div>
          </div>
        </div>
      </section>

      <HomeSections posts={posts} />

      <Footer variant="full-solid" />
    </>
  );
}
