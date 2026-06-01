"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChapterSection } from "@/components/ui/ChapterSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerReveal } from "@/components/motion/Reveal";
import { timeline } from "@/lib/data";
import { chapters } from "@/lib/chapters";
import { slideInLeft, slideInRight } from "@/lib/motion";

export function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <ChapterSection id="journey" chapter={chapters.journey} className="overflow-hidden">
      <SectionHeader
        label="Academic Journey"
        title="The path so far"
        description="A timeline of learning, specialization, and hands-on projects along the way."
      />

      <div ref={containerRef} className="relative">
        <div className="absolute left-4 top-0 hidden h-full w-px bg-border md:left-1/2 md:block md:-translate-x-px">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-accent to-indigo-500"
          />
        </div>

        <StaggerReveal slow>
          <ul className="space-y-12 md:space-y-20">
          {timeline.map((item, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.li
                key={item.year}
                variants={isEven ? slideInLeft : slideInRight}
                custom={0}
                className={`relative flex list-none flex-col gap-4 md:flex-row md:items-center ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="absolute left-4 top-6 z-10 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-accent bg-background shadow-[0_0_12px_rgba(34,211,238,0.5)] md:left-1/2 md:block" />

                <span className="font-mono text-sm text-accent md:hidden">
                  {item.year}
                </span>

                <div
                  className={`md:w-[calc(50%-2rem)] ${
                    isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:ml-auto"
                  }`}
                >
                  <article className="glass rounded-2xl p-6 md:p-8">
                    <span className="hidden font-mono text-sm text-accent md:inline-block">
                      {item.year}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent/80">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </article>
                </div>

                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.li>
            );
          })}
          </ul>
        </StaggerReveal>
      </div>
    </ChapterSection>
  );
}
