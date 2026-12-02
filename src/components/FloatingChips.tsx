"use client";
import { useEffect, useState } from "react";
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
  // Phone placement (<=900px): copy is pinned to the bottom there, so the
  // visible chips sit in the band between the nav and the headline.
  mobile?: { top: string; left?: string; right?: string };
};

// Chips live in two safe bands so they never sit on the headline (middle-left)
// or the CTA block (middle-right): a TOP band (12-32%) and a BOTTOM band (78%+).
const CHIPS: Chip[] = [
  // top band
  { who: "Sofie", text: "Going to the airport at 6am", top: "15%", left: "6%", delay: 0, duration: 7.5, hideOnMobile: true },
  { who: "Yelena", text: "Splitting the Airbnb 3 ways", top: "25%", left: "30%", delay: 0.9, duration: 8.5, hideOnMobile: true },
  { who: "Isaac", text: "Let's split a ride", top: "14%", left: "54%", delay: 1.8, duration: 7, mobile: { top: "15%", right: "20px" } },
  { who: "Stan", text: "Concert tickets, 4 of us", top: "26%", left: "74%", delay: 2.7, duration: 9, hideOnMobile: true },
  // bottom band
  { who: "Martin", text: "Drinks tonight? Split the tab", top: "80%", left: "4%", delay: 3.6, duration: 8, mobile: { top: "27%", left: "20px" } },
  { who: "Divine", text: "Anyone want to share a subscription?", top: "85%", left: "34%", delay: 4.5, duration: 9.5, hideOnMobile: true },
  { who: "Ellie", text: "Who's in for movie night?", top: "79%", left: "66%", delay: 5.4, duration: 8, hideOnMobile: true },
];

export default function FloatingChips() {
  // The layer is fixed, so fade it out once the visitor scrolls past the hero
  // instead of letting chips float over the footer / other sections.
  const [past, setPast] = useState(false);
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`${styles.layer} ${past ? styles.layerHidden : ""}`} aria-hidden="true">
      {CHIPS.map((c) => (
        <div
          key={c.text}
          className={`${styles.chip} ${c.hideOnMobile ? styles.hideOnMobile : ""}`}
          style={
            {
              top: c.top,
              left: c.left,
              "--m-top": c.mobile?.top ?? c.top,
              "--m-left": c.mobile?.left ?? "auto",
              "--m-right": c.mobile?.right ?? "auto",
            } as React.CSSProperties
          }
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
