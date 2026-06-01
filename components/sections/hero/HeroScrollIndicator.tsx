"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";

type HeroScrollIndicatorProps = {
  sectionRef: React.RefObject<HTMLElement | null>;
}

export function HeroScrollIndicator({ sectionRef }: HeroScrollIndicatorProps) {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 0.35], [0, 1]);
  const indicatorOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  return (
    <motion.div
      style={{ opacity: indicatorOpacity }}
      className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
        Scroll
      </span>
      <div ref={lineRef} className="relative h-14 w-px overflow-hidden rounded-full bg-border">
        <motion.div
          style={{ scaleY: lineScale }}
          className="origin-top h-full w-full bg-gradient-to-b from-accent to-indigo-400"
        />
      </div>
      <motion.a
        href="#about"
        aria-label="Scroll to about"
        className="text-muted transition-colors hover:text-accent"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.a>
    </motion.div>
  );
}
