"use client";

import Link from "next/link";
import { motion } from "motion/react";

type SystemDevelopmentHeroProps = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  contactButton: string;
  exploreButton: string;
};

export default function SystemDevelopmentHero({
  locale,
  eyebrow,
  title,
  description,
  contactButton,
  exploreButton,
}: SystemDevelopmentHeroProps) {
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
              href="#system-features"
              className="inline-flex items-center gap-3 rounded-full border border-charcoal/20 px-8 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-terracotta hover:bg-white"
            >
              {exploreButton}
              <span className="text-lg">↓</span>
            </a>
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
            className="relative z-10 overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-charcoal/10 bg-[#fffaf5] px-3 py-2.5 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-coral" />
                <span className="h-3 w-3 rounded-full bg-charcoal/15" />
                <span className="h-3 w-3 rounded-full bg-charcoal/15" />
              </div>
              <div className="h-3 w-24 rounded-full bg-charcoal/10" />
              <div className="h-7 w-7 rounded-full bg-coral/15" />
            </div>

            <div className="bg-[#fffaf5] p-1.5 sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-2.5 w-24 rounded-full bg-charcoal/20 sm:h-3" />
                  <div className="mt-2 h-4 w-40 rounded-full bg-charcoal/80 sm:mt-3 sm:h-5" />
                </div>
                <div className="h-7 w-20 rounded-lg bg-coral/15 sm:h-9 sm:w-24" />
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-1.5 sm:mt-8 sm:gap-3">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-charcoal/10 bg-white p-1 sm:rounded-xl sm:p-4"
                  >
                    <div className="h-1.5 w-10 rounded-full bg-charcoal/15 sm:h-2 sm:w-12" />
                    <div className="mt-1.5 h-4 w-8 rounded bg-charcoal/70 sm:mt-4 sm:h-5 sm:w-10" />
                    <div className="mt-1.5 h-1 w-full rounded-full bg-coral/20 sm:mt-3 sm:h-1.5">
                      <div
                        className="h-full rounded-full bg-coral"
                        style={{ width: `${item * 25 + 20}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-1.5 grid grid-cols-[1.4fr_0.8fr] gap-1.5 sm:mt-5 sm:gap-4">
                <div className="min-w-0 rounded-lg border border-charcoal/10 bg-white p-1.5 sm:rounded-xl sm:p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-20 rounded-full bg-charcoal/20 sm:h-3 sm:w-24" />
                    <div className="h-1.5 w-8 rounded-full bg-coral/30 sm:h-2 sm:w-10" />
                  </div>

                  <div className="mt-2 flex h-12 items-end gap-1 sm:mt-6 sm:h-28 sm:gap-2">
                    {[40, 65, 48, 85, 58, 95, 70, 100].map((height, index) => (
                      <div
                        key={index}
                        className="flex-1 rounded-t-md bg-coral/70"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 rounded-lg border border-charcoal/10 bg-white p-1.5 sm:rounded-xl sm:p-4">
                  <div className="h-2 w-14 rounded-full bg-charcoal/20 sm:h-3 sm:w-20" />
                  <div className="relative mx-auto mt-2 flex h-12 w-12 items-center justify-center rounded-full border-[6px] border-coral/20 sm:mt-5 sm:h-24 sm:w-24 sm:border-[10px]">
                    <div className="absolute inset-0 rounded-full border-[6px] border-transparent border-t-terracotta border-r-coral -rotate-45 sm:border-[10px]" />
                    <div className="h-5 w-5 rounded-lg bg-coral/20 sm:h-8 sm:w-8" />
                  </div>
                  <div className="mx-auto mt-1.5 h-1.5 w-10 rounded-full bg-charcoal/15 sm:mt-4 sm:h-2 sm:w-16" />
                </div>
              </div>

              <div className="mt-1.5 rounded-lg border border-charcoal/10 bg-white p-1.5 sm:mt-5 sm:rounded-xl sm:p-4">
                <div className="flex items-center justify-between">
                  <div className="h-2 w-20 rounded-full bg-charcoal/20 sm:h-3 sm:w-24" />
                  <div className="h-1.5 w-10 rounded-full bg-coral/30 sm:h-2 sm:w-12" />
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 sm:mt-5">
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="flex flex-1 items-center gap-1">
                      <div className="flex h-6 w-full items-center justify-center rounded-md bg-coral/10 sm:h-9 sm:rounded-lg">
                        <div className="h-2.5 w-2.5 rounded-sm bg-terracotta/60 sm:h-3 sm:w-3" />
                      </div>
                      {item !== 4 && (
                        <div className="h-px w-2 shrink-0 bg-charcoal/30" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-3 top-1/4 z-20 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:-right-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-100 text-green-700">
                ✓
              </span>
              <div>
                <div className="h-2 w-16 rounded-full bg-charcoal/25" />
                <div className="mt-2 h-2 w-11 rounded-full bg-charcoal/10" />
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, -2, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-3 z-20 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:-left-8"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-coral/15">
                <div className="h-4 w-4 rounded border-2 border-terracotta" />
              </div>
              <div>
                <div className="h-2 w-20 rounded-full bg-charcoal/25" />
                <div className="mt-2 h-2 w-14 rounded-full bg-charcoal/10" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
