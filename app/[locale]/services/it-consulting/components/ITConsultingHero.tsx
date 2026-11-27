"use client";

import Link from "next/link";
import { motion } from "motion/react";

type ITConsultingHeroProps = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  contactButton: string;
  exploreButton: string;
};

const strategyItems = [
  {
    number: "01",
    title: "Technology strategy",
    description: "Choosing the right tools and technologies",
    width: "w-full",
  },
  {
    number: "02",
    title: "System architecture",
    description: "Building a strong technical foundation",
    width: "w-[82%]",
  },
  {
    number: "03",
    title: "Digital growth",
    description: "Creating solutions that scale",
    width: "w-[68%]",
  },
];

export default function ITConsultingHero({
  locale,
  eyebrow,
  title,
  description,
  contactButton,
  exploreButton,
}: ITConsultingHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-cream px-6 py-24 text-charcoal md:px-12 lg:min-h-[760px] lg:px-20 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full bg-terracotta/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 right-0 h-[500px] w-[500px] rounded-full bg-coral/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1fr_1fr]">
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
              href="#consulting-services"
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
          className="relative mx-auto w-full max-w-xl"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 rounded-3xl border border-charcoal/10 bg-white p-6 shadow-2xl sm:p-9"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta">
                  KAY TECH
                </p>
                <h2 className="mt-2 text-xl font-semibold">Digital strategy</h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-coral/10">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-6 w-6 text-terracotta"
                >
                  <path d="M3 17l6-6 4 4 8-9" />
                  <path d="M15 6h6v6" />
                </svg>
              </div>
            </div>

            <div className="mt-8 rounded-2xl bg-[#fffaf5] p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Strategic roadmap</span>
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                  In progress
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {strategyItems.map((item, index) => (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + index * 0.2, duration: 0.5 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-coral/10 text-xs font-bold text-terracotta">
                        {item.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="mt-1 text-xs text-charcoal/50">
                          {item.description}
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-terracotta">
                        0{index + 1}
                      </span>
                    </div>

                    <div className="ml-12 mt-3 h-1.5 overflow-hidden rounded-full bg-charcoal/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width:
                            index === 0 ? "90%" : index === 1 ? "70%" : "50%",
                        }}
                        transition={{
                          duration: 1,
                          delay: 1 + index * 0.2,
                          ease: "easeOut",
                        }}
                        className={`h-full rounded-full bg-coral ${item.width}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-charcoal/10 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral/10 text-terracotta">
                  <span className="text-lg">◇</span>
                </div>
                <p className="mt-3 text-sm font-semibold">Smart decisions</p>
                <p className="mt-1 text-xs text-charcoal/50">
                  Technology with purpose
                </p>
              </div>

              <div className="rounded-2xl border border-charcoal/10 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-terracotta/10 text-terracotta">
                  <span className="text-lg">↗</span>
                </div>
                <p className="mt-3 text-sm font-semibold">Future ready</p>
                <p className="mt-1 text-xs text-charcoal/50">Built to grow</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, 2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-3 top-1/4 z-20 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:-right-7"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-100 text-green-700">
                ✓
              </span>
              <div>
                <p className="text-xs font-semibold">Strategy aligned</p>
                <p className="mt-1 text-[10px] text-charcoal/50">
                  Clear direction
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
