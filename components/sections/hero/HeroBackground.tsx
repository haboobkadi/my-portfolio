"use client";

import dynamic from "next/dynamic";

const HeroNetworkScene = dynamic(
  () =>
    import("@/components/sections/hero/HeroNetworkScene").then(
      (m) => m.HeroNetworkScene,
    ),
  { ssr: false },
);

export function HeroBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <HeroNetworkScene />

      {/* Readability overlays — content stays above via z-index */}
      <div className="absolute inset-0 z-[1] bg-grid opacity-20" />
      <div className="hero-vignette absolute inset-0 z-[2]" />
      <div className="hero-network-fade absolute inset-0 z-[3]" />
    </div>
  );
}
