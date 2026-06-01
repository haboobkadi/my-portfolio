"use client";

import { motion } from "framer-motion";
import { lineGrow } from "@/lib/motion";

type ChapterBridgeProps = {
  from?: string;
  to?: string;
};

export function ChapterBridge({ from, to }: ChapterBridgeProps) {
  return (
    <div
      className="chapter-bridge relative mx-auto flex max-w-6xl flex-col items-center px-6 py-16 md:px-12 lg:px-20"
      aria-hidden
    >
      <motion.div
        variants={lineGrow}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20%" }}
        className="h-px w-full max-w-md origin-center bg-gradient-to-r from-transparent via-accent/50 to-transparent"
      />
      {(from || to) && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-4 font-mono text-[10px] uppercase tracking-[0.3em] text-muted"
        >
          {from && to ? `${from} → ${to}` : from || to}
        </motion.p>
      )}
    </div>
  );
}
