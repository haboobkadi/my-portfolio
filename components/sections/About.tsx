"use client";

import { motion } from "framer-motion";
import { Brain, Shield, Cpu } from "lucide-react";
import { ChapterSection } from "@/components/ui/ChapterSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerReveal } from "@/components/motion/Reveal";
import { aboutCards } from "@/lib/data";
import { chapters } from "@/lib/chapters";
import { blurFade } from "@/lib/motion";

const iconMap = {
  brain: Brain,
  shield: Shield,
  cpu: Cpu,
} as const;

export function About() {
  return (
    <ChapterSection id="about" chapter={chapters.about}>
      <SectionHeader
        label="About"
        title="Engineer with a systems mindset"
        description="Computer Science Engineer specialized in Computer Networks and Distributed Systems. I build full‑stack web apps and I'm learning AI through small projects — with a focus on clarity, reliability, and real-world constraints."
      />

      <StaggerReveal className="grid gap-6 md:grid-cols-3">
        {aboutCards.map((card, i) => {
          const Icon = iconMap[card.icon as keyof typeof iconMap];
          return (
            <motion.article
              key={card.title}
              variants={blurFade}
              custom={i}
              whileHover={{ y: -4 }}
              className="group glass rounded-2xl p-8 transition-shadow hover:shadow-xl hover:shadow-accent/5"
            >
              <div className="mb-5 inline-flex rounded-xl bg-accent/10 p-3 text-accent transition-colors group-hover:bg-accent/20">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {card.description}
              </p>
            </motion.article>
          );
        })}
      </StaggerReveal>
    </ChapterSection>
  );
}
