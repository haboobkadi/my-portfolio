"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { ReactNode } from "react";
import {
  blurFade,
  fadeUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  staggerSlow,
} from "@/lib/motion";

type StaggerRevealProps = {
  children: ReactNode;
  className?: string;
  slow?: boolean;
  once?: boolean;
};

export function StaggerReveal({
  children,
  className = "",
  slow = false,
  once = true,
}: StaggerRevealProps) {
  return (
    <motion.div
      variants={slow ? staggerSlow : staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-12%", amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const variantMap = {
  fadeUp,
  slideLeft: slideInLeft,
  slideRight: slideInRight,
  blur: blurFade,
} as const;

type RevealItemProps = HTMLMotionProps<"div"> & {
  variant?: keyof typeof variantMap;
  index?: number;
};

export function RevealItem({
  children,
  className = "",
  variant = "fadeUp",
  index = 0,
  ...props
}: RevealItemProps) {
  return (
    <motion.div
      variants={variantMap[variant]}
      custom={index}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
