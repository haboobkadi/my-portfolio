"use client";

import { motion } from "framer-motion";
import { blurFade, staggerContainer } from "@/lib/motion";

type SectionHeaderProps = {
  label: string;
  title: string;
  description?: string;
};

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-12%", amount: 0.2 }}
      className="mb-14 md:mb-16"
    >
      <motion.p
        variants={blurFade}
        custom={0}
        className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent"
      >
        {label}
      </motion.p>
      <motion.h2
        variants={blurFade}
        custom={1}
        className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={blurFade}
          custom={2}
          className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
