"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, CheckCircle2, Film } from "lucide-react";
import { blurFade, staggerContainer } from "@/lib/motion";
import type { projects } from "@/lib/data";
import { IoTIdsDefenseScene } from "@/components/sections/projects/IoTIdsDefenseScene";

export type Project = (typeof projects)[number];

type ProjectSceneProps = {
  project: Project;
  sceneNumber: number;
  totalScenes: number;
};

export function ProjectScene({ project, sceneNumber, totalScenes }: ProjectSceneProps) {
  const ref = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.06]);
  const contentY = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [60, 0, 0, -40]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [0, 1, 1, 0.4],
  );
  const curtainScale = useTransform(scrollYProgress, [0, 0.22], [1, 0]);

  const spotlightX = useSpring(useTransform(mouseX, [0, 1], [25, 75]), {
    stiffness: 120,
    damping: 24,
  });
  const spotlightY = useSpring(useTransform(mouseY, [0, 1], [20, 80]), {
    stiffness: 120,
    damping: 24,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${spotlightX}% ${spotlightY}%, rgba(34, 211, 238, 0.14), transparent 65%)`;

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [2.5, -2.5]), {
    stiffness: 200,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-2.5, 2.5]), {
    stiffness: 200,
    damping: 26,
  });

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <motion.article
      ref={ref}
      id={`project-${project.index}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-8%", amount: 0.25 }}
      className="project-scene group relative scroll-mt-28"
      style={{ perspective: 1400 }}
    >
      {/* Curtain reveal */}
      <motion.div
        style={{ scaleY: curtainScale }}
        className="project-scene-curtain pointer-events-none absolute inset-x-0 top-0 z-30 h-[45%] origin-top bg-background"
      />
      <motion.div
        style={{ scaleY: curtainScale }}
        className="project-scene-curtain pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[45%] origin-bottom bg-background"
      />

      {/* Parallax background */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className={`absolute -inset-[20%] bg-gradient-to-br ${project.gradient}`}
        />
        <div className="project-scene-grain absolute inset-0 opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/50" />
      </div>

      {/* Spotlight */}
      <motion.div
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0 z-[1] rounded-3xl opacity-80 transition-opacity duration-500 group-hover:opacity-100"
      />

      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          y: contentY,
          opacity: contentOpacity,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="project-scene-panel relative z-10 min-h-[min(75vh,720px)] overflow-hidden rounded-3xl border border-white/[0.06] p-8 md:p-12 lg:p-14"
      >
        {/* Scene label */}
        <motion.div
          variants={blurFade}
          custom={0}
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/30 bg-accent/10">
              <Film className="h-4 w-4 text-accent" />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-accent">
                Scene {project.index} · {sceneNumber} of {totalScenes}
              </p>
              <p className="font-mono text-xs text-muted">{project.category}</p>
            </div>
          </div>
          <span className="font-display text-6xl font-bold leading-none text-foreground/[0.06] md:text-7xl">
            {project.index}
          </span>
        </motion.div>

        <motion.div variants={blurFade} custom={1}>
          <h3 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-2xl text-lg text-foreground/85 md:text-xl">
            {project.summary}
          </p>
        </motion.div>

        <motion.p
          variants={blurFade}
          custom={2}
          className="mt-6 max-w-3xl text-sm leading-relaxed text-muted md:text-base"
        >
          {project.description}
        </motion.p>

        {project.index === "01" && (
          <motion.div variants={blurFade} custom={3} className="mt-10">
            <IoTIdsDefenseScene />
          </motion.div>
        )}

        <motion.ul
          variants={blurFade}
          custom={4}
          className="mt-10 grid gap-3 sm:grid-cols-2"
        >
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-xl border border-border/50 bg-surface/30 p-4 text-sm leading-relaxed text-muted backdrop-blur-sm transition-colors group-hover:border-accent/20 group-hover:bg-surface/50"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{item}</span>
            </li>
          ))}
        </motion.ul>

        <motion.div variants={blurFade} custom={5} className="mt-10">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
            Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tech-badge">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={blurFade}
          custom={6}
          className="mt-10 flex items-center justify-between border-t border-border/50 pt-8"
        >
          <span className="font-mono text-xs text-muted">
            Case study · {project.index}
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface/40 text-muted transition-all group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-accent group-hover:shadow-lg group-hover:shadow-accent/10">
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}
