"use client";

import Link from "next/link";
import { motion } from "motion/react";

type SystemDevelopmentCTAProps = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
};

export default function SystemDevelopmentCTA({
  locale,
  eyebrow,
  title,
  description,
  buttonText,
}: SystemDevelopmentCTAProps) {
  return (
    <section className="bg-charcoal px-6 py-24 text-white md:px-12 lg:px-20 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/15 bg-charcoal px-8 py-16 text-white sm:px-14 sm:py-20 lg:px-20"
      >
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-coral/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-terracotta/15 blur-3xl" />

        <div className="relative z-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-terracotta">
            {eyebrow}
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {title}
            <span className="text-coral">.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">
            {description}
          </p>

          <Link
            href={`/${locale}/contact`}
            className="mt-10 inline-flex items-center gap-4 rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-charcoal"
          >
            {buttonText}
            <span className="text-lg">→</span>
          </Link>
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -right-16 -bottom-32 hidden h-80 w-80 rounded-full border border-terracotta/20 lg:block"
        />
      </motion.div>
    </section>
  );
}
