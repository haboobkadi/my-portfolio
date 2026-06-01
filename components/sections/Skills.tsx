"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ChapterSection } from "@/components/ui/ChapterSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerReveal } from "@/components/motion/Reveal";
import { skills } from "@/lib/data";
import { chapters } from "@/lib/chapters";
import { blurFade } from "@/lib/motion";

const categories = [...new Set(skills.map((s) => s.category))];

export function Skills() {
  const [active, setActive] = useState<string | "all">("all");

  const filtered =
    active === "all" ? skills : skills.filter((s) => s.category === active);

  return (
    <ChapterSection id="skills" chapter={chapters.skills}>
      <SectionHeader
        label="Skills"
        title="Skills I work with"
        description="A realistic snapshot of what I use today — strongest in web development and networking, with fundamentals in security, IoT, and machine learning."
      />

      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10 flex flex-wrap gap-2"
      >
        <FilterChip
          label="All"
          active={active === "all"}
          onClick={() => setActive("all")}
        />
        {categories.map((cat) => (
          <FilterChip
            key={cat}
            label={cat}
            active={active === cat}
            onClick={() => setActive(cat)}
          />
        ))}
      </motion.div>

      <StaggerReveal className="grid gap-4 sm:grid-cols-2" key={active}>
        {filtered.map((skill, i) => (
          <motion.div key={skill.name} variants={blurFade} custom={i}>
            <SkillBar skill={skill} index={i} />
          </motion.div>
        ))}
      </StaggerReveal>
    </ChapterSection>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
        active
          ? "bg-accent text-background"
          : "border border-border text-muted hover:border-accent/30 hover:text-foreground"
      }`}
    >
      {label}
    </button>
  );
}

function SkillBar({
  skill,
  index,
}: {
  skill: (typeof skills)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`glass rounded-xl p-5 transition-all ${
        hovered ? "border-accent/30 shadow-lg shadow-accent/5" : ""
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-medium text-foreground">{skill.name}</span>
        <motion.span
          animate={{ scale: hovered ? 1.1 : 1 }}
          className="font-mono text-sm text-accent"
        >
          {skill.level}%
        </motion.span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-surface-elevated">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-accent to-indigo-400"
        />
      </div>
      <p className="mt-2 font-mono text-xs text-muted">{skill.category}</p>
    </motion.div>
  );
}
