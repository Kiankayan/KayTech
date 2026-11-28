"use client";

import { motion, useReducedMotion } from "motion/react";

type AnimatedHeadingProps = {
  children: React.ReactNode;
  className?: string;
};

export default function AnimatedHeading({
  children,
  className,
}: AnimatedHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.h1
      initial={shouldReduceMotion ? false : { opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1.2,
        ease: "easeOut",
      }}
      className={className}
    >
      {children}
    </motion.h1>
  );
}
