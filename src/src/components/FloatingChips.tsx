"use client";
import styles from "./FloatingChips.module.css";

type Chip = {
  who: string;
  text: string;
  // position as % of the hero (top / left), kept clear of the headline + CTA
  top: string;
  left: string;
  delay: number; // seconds, staggers the float + fade-in
  duration: number; // seconds, one float cycle
  hideOnMobile?: boolean;
};

const CHIPS: Chip[] = [
  { who: "Amara", text: "Let's split a ride", top: "17%", left: "56%", delay: 0, duration: 7 },
  { who: "Tunde", text: "Drinks tonight? Split the tab", top: "72%", left: "6%", delay: 1.2, duration: 8 },
  { who: "Chioma", text: "Anyone want to share a subscription?", top: "80%", left: "52%", delay: 2.4, duration: 9, hideOnMobile: true },
  { who: "Ife", text: "Going to the airport at 6am", top: "13%", left: "6%", delay: 3.4, duration: 7.5, hideOnMobile: true },
  { who: "Sam", text: "Splitting the Airbnb 3 ways", top: "62%", left: "74%", delay: 4.6, duration: 8.5, hideOnMobile: true },
];

export default function FloatingChips() {
  return (
    <div className={styles.layer} aria-hidden="true">
      {CHIPS.map((c) => (
        <div
          key={c.text}
          className={`${styles.chip} ${c.hideOnMobile ? styles.hideOnMobile : ""}`}
          style={{ top: c.top, left: c.left }}
        >
          <div
            className={styles.float}
            style={{
              animationDelay: `${c.delay}s`,
              animationDuration: `${c.duration}s`,
            }}
          >
            <span className={styles.avatar}>{c.who[0]}</span>
            <span className={styles.body}>
              <span className={styles.meta}>
                <span className={styles.dot} />
                {c.who} <em>right now</em>
              </span>
              <span className={styles.text}>{c.text}</span>
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
