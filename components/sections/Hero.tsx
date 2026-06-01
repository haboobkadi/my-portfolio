"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { personal } from "@/lib/data";
import { chapters } from "@/lib/chapters";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { HeroBackground } from "@/components/sections/hero/HeroBackground";
import { HeroGlowTitle } from "@/components/sections/hero/HeroGlowTitle";
import { HeroScrollIndicator } from "@/components/sections/hero/HeroScrollIndicator";
import { HeroPortrait } from "@/components/sections/hero/HeroPortrait";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.94]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  return (
    <section
      ref={sectionRef}
      id="prologue"
      className="story-prologue relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6 pt-24 md:px-12 lg:px-20"
    >
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="absolute left-6 top-28 z-20 md:left-12 lg:left-20"
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
          Chapter {chapters.prologue.number} · {chapters.prologue.label}
        </p>
      </motion.div>

      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <HeroBackground />
      </motion.div>

      <motion.div
        style={{
          y: contentY,
          opacity: contentOpacity,
          scale: contentScale,
        }}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* Left: copy */ }
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 hero-badge-glow px-4 py-2"
            >
              <motion.span
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Sparkles className="h-4 w-4 text-accent" />
              </motion.span>
              <span className="font-mono text-xs tracking-[0.15em] text-foreground/80">
                AI · SECURITY · IOT · ML
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-accent sm:inline-block" />
              <span className="hidden font-mono text-xs text-muted sm:inline">
                {new Date().getFullYear()}
              </span>
            </motion.div>

            <motion.div variants={fadeUp} custom={1}>
              <HeroGlowTitle text={personal.name} />
            </motion.div>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="hero-tagline-shimmer mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl lg:mx-0"
            >
              {personal.tagline}
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              {personal.fields.map((field, i) => (
                <motion.span
                  key={field}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.07, duration: 0.5, ease }}
                  whileHover={{
                    scale: 1.04,
                    boxShadow: "0 0 24px rgba(34, 211, 238, 0.2)",
                  }}
                  className="hero-field-pill cursor-default rounded-full border border-border/80 bg-surface/60 px-4 py-2 text-sm text-foreground/90 backdrop-blur-sm"
                >
                  {field}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              custom={4}
              className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="hero-cta-primary group relative overflow-hidden rounded-full px-8 py-3.5 text-sm font-semibold text-background"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="hero-cta-secondary rounded-full border border-border px-8 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-accent/50"
              >
                Contact Me
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right: portrait */ }
          <div className="relative flex justify-center lg:justify-end">
            <HeroPortrait />
          </div>
        </div>
      </motion.div>

      <div className="relative z-20">
        <HeroScrollIndicator sectionRef={sectionRef} />
      </div>
    </section>
  );
}
