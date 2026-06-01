"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

type HeroGlowTitleProps = {
  text: string;
};

export function HeroGlowTitle({ text }: HeroGlowTitleProps) {
  const words = text.split(" ");

  return (
    <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline-flex flex-wrap justify-center gap-x-[0.28em] gap-y-1">
        {words.map((word, wi) => (
          <span key={wi} className="inline-flex">
            {word.split("").map((char, ci) => (
              <motion.span
                key={`${wi}-${ci}`}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.35 + (wi * word.length + ci) * 0.04,
                  ease,
                }}
                className="hero-glow-char inline-block text-gradient"
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
