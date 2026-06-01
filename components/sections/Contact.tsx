"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { ChapterSection } from "@/components/ui/ChapterSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StaggerReveal } from "@/components/motion/Reveal";
import { personal } from "@/lib/data";
import { chapters } from "@/lib/chapters";
import { slideInLeft, slideInRight } from "@/lib/motion";
import { HeroPortrait } from "@/components/sections/hero/HeroPortrait";

export function Contact() {
  return (
    <ChapterSection id="contact" chapter={chapters.contact} tall={false}>
      <SectionHeader
        label="Contact"
        title="Let's connect"
        description="Open to internships, collaborations, and conversations about web development, networking, or learning projects."
      />

      <StaggerReveal className="grid gap-8 lg:grid-cols-2">
        <motion.div variants={slideInLeft} custom={0} className="space-y-6">
          <div className="glass rounded-2xl p-8">
            <div className="mb-6 flex justify-center sm:justify-start">
              <HeroPortrait size="sm" className="lg:mx-0" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-foreground">
              {personal.name}
            </h3>
            <p className="mt-2 text-muted">{personal.tagline}</p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center gap-3 text-sm text-muted">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${personal.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {personal.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                {personal.location}
              </li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-2">
            {personal.fields.map((field) => (
              <span
                key={field}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted"
              >
                {field}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.form
          variants={slideInRight}
          custom={0}
          className="glass rounded-2xl p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-muted">
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-muted">
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-sm text-muted">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                placeholder="Tell me about your project..."
                className="w-full resize-none rounded-xl border border-border bg-surface/50 px-4 py-3 text-sm text-foreground placeholder:text-muted/50 outline-none transition-colors focus:border-accent/50 focus:ring-1 focus:ring-accent/30"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-semibold text-background transition-all hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20"
            >
              Send Message
              <Send className="h-4 w-4" />
            </button>
          </div>
        </motion.form>
      </StaggerReveal>
    </ChapterSection>
  );
}
