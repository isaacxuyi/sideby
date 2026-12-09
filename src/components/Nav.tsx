import Link from "next/link";
import styles from "./Nav.module.css";

type NavProps = {
  variant?: "home" | "simple";
};

export default function Nav({ variant = "simple" }: NavProps) {
  if (variant === "home") {
    return (
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo} aria-label="Sideby home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/sideby-logo.png"
            alt="Sideby"
            className={styles.logoImg}
          />
        </Link>
        <div className={styles.navActions}>
          <Link href="/blog" className={styles.navLink}>
            Blog
          </Link>
          <Link href="/login" className={styles.btnGhost}>
            Log in
          </Link>
          <Link href="/join" className={styles.btnWhite}>
            Join sideby
          </Link>
        </div>
      </nav>
    );
  }

  return (
    <nav className={styles.navSimple}>
      <Link href="/" className={styles.logoSimple} aria-label="Sideby home">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sideby-logo.png"
          alt="Sideby"
          className={styles.logoImgSimple}
        />
      </Link>
      <div className={styles.navActions}>
        <Link href="/blog" className={styles.navLink}>
          Blog
        </Link>
        <Link href="/" className={styles.btnWhiteSimple}>
          Home
        </Link>
      </div>
    </nav>
  );
}
