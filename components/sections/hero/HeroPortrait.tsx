"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { personal } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;

const sizeConfig = {
  lg: {
    wrapper: "w-full max-w-[min(72vw,300px)] sm:max-w-[320px]",
    showMeta: true,
    ringOuter: "-inset-[18px]",
    ringMid: "-inset-[14px]",
    ringInner: "-inset-[8px]",
  },
  sm: {
    wrapper: "w-[130px] sm:w-[150px]",
    showMeta: false,
    ringOuter: "-inset-[12px]",
    ringMid: "-inset-[9px]",
    ringInner: "-inset-[5px]",
  },
} as const;

type HeroPortraitProps = {
  size?: keyof typeof sizeConfig;
  className?: string;
};

export function HeroPortrait({ size = "lg", className = "" }: HeroPortraitProps) {
  const config = sizeConfig[size];
  const isLarge = size === "lg";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.85, delay: isLarge ? 0.55 : 0.2, ease }}
      className={`relative mx-auto ${config.wrapper} ${className}`}
      style={{ perspective: 1200 }}
    >
      <div className="id-holo-aura pointer-events-none absolute -inset-8 rounded-3xl" />

      <motion.div
        animate={isLarge ? { y: [0, -8, 0] } : { y: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group relative"
      >
        {/* Rotating rings around photo */}
        <motion.div
          className={`id-holo-ring id-holo-ring-outer absolute ${config.ringOuter} rounded-full`}
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className={`id-holo-ring id-holo-ring-mid absolute ${config.ringMid} rounded-full`}
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className={`id-holo-ring id-holo-ring-inner absolute ${config.ringInner} rounded-full border border-dashed border-accent/25`}
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        />

        <article className="id-holo-card relative overflow-hidden rounded-2xl border border-white/10 bg-surface/40 p-4 shadow-2xl backdrop-blur-md sm:p-5">
          {config.showMeta && (
            <header className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                Identity
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted">
                <span className="id-holo-status h-1.5 w-1.5 rounded-full" />
                Active
              </span>
            </header>
          )}

          <div className="relative mx-auto aspect-square w-[72%] max-w-[200px]">
            <div className="id-holo-photo-depth relative h-full w-full overflow-hidden rounded-full border border-white/15 bg-surface/80 shadow-inner">
              <Image
                src={personal.profileImage}
                alt={`${personal.name} — professional portrait`}
                width={800}
                height={800}
                priority={isLarge}
                sizes={
                  isLarge
                    ? "(max-width: 1024px) 200px, 220px"
                    : "150px"
                }
                className="h-full w-full select-none object-cover object-[center_18%]"
              />

              <div className="id-holo-grid pointer-events-none absolute inset-0 rounded-full opacity-40" />
              <div className="id-holo-scan pointer-events-none absolute inset-x-0 z-10 h-[2px]" />
              <div className="id-holo-specular pointer-events-none absolute inset-0 z-10 rounded-full" />
            </div>
          </div>

          {config.showMeta && (
            <footer className="mt-5 space-y-1 text-center">
              <p className="font-display text-lg font-semibold tracking-tight text-foreground">
                {personal.name}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Computer Science Engineer
              </p>
            </footer>
          )}

          <div className="id-holo-card-shine pointer-events-none absolute inset-0 rounded-2xl" />
        </article>

        <div className="id-holo-hover-glow pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </motion.div>
    </motion.div>
  );
}
