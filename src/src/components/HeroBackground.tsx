"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./HeroBackground.module.css";

type Orb = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
};

const PALETTE = ["#3d2112", "#7a451e", "#c87932", "#452613", "#1e1108"];

// Background videos, in rotation order. All are muted (audio stripped).
const VIDEOS = [
  "/video/hero-bg.mp4",
  "/video/hero-ride.mp4",
  "/video/hero-drinks.mp4",
  "/video/hero-subscriptions.mp4",
];

// How long each clip stays on screen, and how long the crossfade takes.
// Keep FADE_MS in sync with the transition duration in HeroBackground.module.css.
const HOLD_MS = 9000;
const FADE_MS = 2200;

export default function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [firstReady, setFirstReady] = useState(false);

  // React doesn't reliably render the `muted` attribute into the
  // server-rendered HTML for <video>, so set the property directly and call
  // play() ourselves. Only the first clip starts; the rest are started just
  // before they fade in so we never decode four videos at once.
  useEffect(() => {
    videoRefs.current.forEach((v) => {
      if (v) v.muted = true;
    });
    const first = videoRefs.current[0];
    if (!first) return;
    if (first.readyState >= 2) setFirstReady(true);
    first.play().catch(() => {
      // Autoplay can be blocked (e.g. low-power mode) — the first frame still
      // shows behind the scrim.
    });
  }, []);

  // Rotate on a timer.
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % VIDEOS.length);
    }, HOLD_MS);
    return () => window.clearInterval(id);
  }, []);

  // When the active clip changes: start the new one from the top, then pause
  // the previous one once it has fully faded out.
  const prevRef = useRef(0);
  useEffect(() => {
    const prev = prevRef.current;
    prevRef.current = active;
    if (prev === active) return;
    const next = videoRefs.current[active];
    if (next) {
      next.currentTime = 0;
      next.play().catch(() => {});
    }
    const t = window.setTimeout(() => {
      const old = videoRefs.current[prev];
      if (old && prevRef.current !== prev) old.pause();
    }, FADE_MS + 200);
    return () => window.clearTimeout(t);
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0;
    let h = 0;
    let orbs: Orb[] = [];
    let animationFrame = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      orbs = Array.from({ length: 16 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 100 + Math.random() * 200,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.3 + Math.random() * 0.35,
      }));
    }
    function draw() {
      if (!ctx) return;
      ctx.fillStyle = "#0f0a07";
      ctx.fillRect(0, 0, w, h);
      for (const o of orbs) {
        if (!reduced) {
          o.x += o.vx;
          o.y += o.vy;
          if (o.x < -o.r) o.x = w + o.r;
          if (o.x > w + o.r) o.x = -o.r;
          if (o.y < -o.r) o.y = h + o.r;
          if (o.y > h + o.r) o.y = -o.r;
        }
        const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
        grad.addColorStop(0, o.color + "ee");
        grad.addColorStop(1, o.color + "00");
        ctx.fillStyle = grad;
        ctx.globalAlpha = o.alpha;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animationFrame = requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize);
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="bokeh-canvas" className={styles.bokehCanvas} />
      {VIDEOS.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            videoRefs.current[i] = el;
          }}
          muted
          loop
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
          onLoadedData={i === 0 ? () => setFirstReady(true) : undefined}
          className={`${styles.bgVideo} ${
            i === active && (i !== 0 || firstReady) ? styles.bgVideoActive : ""
          }`}
          aria-hidden="true"
        >
          <source src={src} type="video/mp4" />
        </video>
      ))}
      <div className={styles.siteScrim} />
    </>
  );
}
