import Link from "next/link";
import styles from "./Nav.module.css";

type NavProps = {
  variant?: "home" | "simple";
};

export default function Nav({ variant = "simple" }: NavProps) {
  if (variant === "home") {
    return (
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          sideby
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
      <Link href="/" className={styles.logoSimple}>
        sideby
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
