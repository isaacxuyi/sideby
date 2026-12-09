"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: "linear-gradient(90deg, #a7e46b, #e08b38)",
        transformOrigin: "0% 50%",
        scaleX,
        zIndex: 60,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
