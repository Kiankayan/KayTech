"use client";

import Link from "next/link";
import { motion } from "motion/react";

type WebDevelopmentHeroProps = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  contactButton: string;
  exploreButton: string;
  benefits: string[];
  responsiveTitle: string;
  responsiveDescription: string;
};

export default function WebDevelopmentHero({
  locale,
  eyebrow,
  title,
  description,
  contactButton,
  exploreButton,
  benefits,
  responsiveTitle,
  responsiveDescription,
}: WebDevelopmentHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-cream px-6 py-24 text-charcoal md:px-12 lg:min-h-[760px] lg:px-20 lg:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-coral/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-1/3 h-[450px] w-[450px] rounded-full bg-terracotta/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <p className="mb-7 text-sm font-semibold uppercase tracking-[0.25em] text-terracotta">
            {eyebrow}
          </p>

          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {title}
            <span className="text-coral">.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/65">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-3 rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-charcoal"
            >
              {contactButton}
              <span className="text-lg">→</span>
            </Link>

            <a
              href="#web-features"
              className="inline-flex items-center rounded-full border border-charcoal/20 px-8 py-4 text-sm font-semibold transition-all duration-300 hover:border-terracotta hover:bg-white"
            >
              {exploreButton}
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 text-sm font-medium text-charcoal/65">
            {benefits.map((item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-coral" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-2xl"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10"
          >
            <div className="overflow-hidden rounded-t-2xl border-[5px] border-charcoal bg-charcoal shadow-2xl sm:border-[7px]">
              <div className="flex h-8 items-center gap-1.5 bg-charcoal px-3">
                <span className="h-2 w-2 rounded-full bg-coral" />
                <span className="h-2 w-2 rounded-full bg-white/40" />
                <span className="h-2 w-2 rounded-full bg-white/40" />
                <div className="ml-4 h-4 flex-1 rounded-full bg-white/10" />
              </div>

              <div className="min-h-0 bg-[#fffaf5] px-3 py-0 sm:min-h-[340px] sm:p-8">
                <div className="flex items-center justify-between border-b border-charcoal/10 pb-2 sm:pb-4">
                  <span className="text-xs font-bold tracking-tight sm:text-sm">
                    STUDIO<span className="text-coral">.</span>
                  </span>
                  <div className="flex gap-2 sm:gap-3">
                    <span className="h-1.5 w-6 rounded-full bg-charcoal/20 sm:h-2 sm:w-8" />
                    <span className="h-1.5 w-6 rounded-full bg-charcoal/20 sm:h-2 sm:w-8" />
                    <span className="h-1.5 w-6 rounded-full bg-charcoal/20 sm:h-2 sm:w-8" />
                  </div>
                </div>

                <div className="grid grid-cols-2 items-center gap-3 py-1 sm:gap-4 sm:py-8">
                  <div>
                    <div className="h-2 w-16 rounded-full bg-coral/50 sm:h-3 sm:w-20" />
                    <div className="mt-2 h-3.5 w-full rounded bg-charcoal/80 sm:mt-4 sm:h-5" />
                    <div className="mt-1.5 h-3.5 w-4/5 rounded bg-charcoal/80 sm:mt-2 sm:h-5" />
                    <div className="mt-2 h-1.5 w-full rounded bg-charcoal/10 sm:mt-4 sm:h-2" />
                    <div className="mt-1.5 h-1.5 w-4/5 rounded bg-charcoal/10 sm:mt-2 sm:h-2" />
                    <div className="mt-3 h-6 w-20 rounded-full bg-coral sm:mt-5 sm:h-8 sm:w-24" />
                  </div>

                  <div className="relative h-20 overflow-hidden rounded-xl bg-gradient-to-br from-[#f6c8b9] via-[#e99b83] to-[#b96854] sm:h-48">
                    <div className="absolute -right-5 top-3 h-20 w-20 rounded-full bg-white/30 blur-xl sm:top-5 sm:h-28 sm:w-28" />
                    <div className="absolute bottom-0 left-3 h-14 w-12 rounded-t-full bg-[#f8e5d5] sm:left-4 sm:h-24 sm:w-20" />
                    <div className="absolute bottom-0 right-3 h-16 w-12 rounded-t-full bg-[#f2d2be] sm:right-5 sm:h-32 sm:w-20" />
                    <div className="absolute bottom-0 left-1/2 h-10 w-10 -translate-x-1/2 rounded-t-full bg-[#fff7ef] sm:h-16 sm:w-16" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[1, 2, 3].map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-charcoal/10 bg-white p-2 sm:p-3"
                    >
                      <div className="h-3.5 w-3.5 rounded-md bg-coral/20 sm:h-5 sm:w-5" />
                      <div className="mt-1.5 h-1.5 w-full rounded bg-charcoal/20 sm:mt-3 sm:h-2" />
                      <div className="mt-1 h-1.5 w-3/4 rounded bg-charcoal/10 sm:mt-2 sm:h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mx-auto h-3 w-[108%] -translate-x-[4%] rounded-b-xl bg-gradient-to-b from-[#b9b7b4] to-[#777571] shadow-lg" />
            <div className="mx-auto h-1 w-1/4 rounded-b-lg bg-charcoal/40" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-3 top-1/4 z-20 w-28 rounded-2xl border border-white/70 bg-white/90 p-3 shadow-xl backdrop-blur-md sm:-right-8 sm:w-36 sm:p-4"
          >
            <div className="h-2 w-12 rounded-full bg-coral/60" />
            <div className="mt-3 flex items-center gap-2">
              <span className="h-7 w-7 rounded-lg bg-coral/15" />
              <div className="flex-1">
                <div className="h-2 w-full rounded bg-charcoal/20" />
                <div className="mt-1.5 h-2 w-2/3 rounded bg-charcoal/10" />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-3 z-20 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-8 sm:px-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral/15 text-lg text-terracotta">
                ✓
              </span>
              <div>
                <p className="text-xs font-semibold">{responsiveTitle}</p>
                <p className="mt-1 text-[10px] text-charcoal/50">
                  {responsiveDescription}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
