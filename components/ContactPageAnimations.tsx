"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
};

export default function ContactPageAnimations({
  children,
  direction = "up",
  delay = 0,
  className,
}: Props) {
  const reducedMotion = useReducedMotion();

  const initialPosition = {
    up: { y: 35, x: 0 },
    left: { y: 0, x: -35 },
    right: { y: 0, x: 35 },
  };

  return (
    <motion.div
      initial={
        reducedMotion
          ? { opacity: 1, x: 0, y: 0 }
          : { opacity: 0, ...initialPosition[direction] }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reducedMotion ? 0 : 0.7,
        delay: reducedMotion ? 0 : delay,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
