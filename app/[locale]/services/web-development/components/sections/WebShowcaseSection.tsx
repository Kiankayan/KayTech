"use client";

import { motion } from "motion/react";
import { LuPalette, LuMonitorSmartphone, LuCpu } from "react-icons/lu";

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type ShowcaseProps = SectionProps & {
  pointOne: string;
  pointTwo: string;
  pointThree: string;
};

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export function WebShowcaseSection({
  eyebrow,
  title,
  description,
  pointOne,
  pointTwo,
  pointThree,
}: ShowcaseProps) {
  return (
    <section className="overflow-hidden bg-cream px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-terracotta">
            {eyebrow}
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            {title}
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-charcoal/65">
            {description}
          </p>

          <div className="mt-10 space-y-5">
            {[pointOne, pointTwo, pointThree].map((point, index) => {
              const icons = [LuPalette, LuMonitorSmartphone, LuCpu];
              const PointIcon = icons[index];

              return (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex items-center gap-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-coral/30 bg-coral/10 text-terracotta">
                    <PointIcon size={19} />
                  </span>
                  <span className="font-medium">{point}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-2xl border border-charcoal/10 bg-white p-3 shadow-2xl sm:p-6"
          >
            <div className="flex items-center gap-2 border-b border-charcoal/10 pb-3 sm:pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e6c5a8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c9d8c5]" />
              <div className="ml-2 h-4 flex-1 rounded-full bg-sand sm:ml-4 sm:h-5" />
            </div>

            <div className="grid grid-cols-2 items-center gap-3 py-3 sm:gap-6 sm:py-8">
              <div>
                <div className="h-2 w-12 rounded-full bg-coral/50 sm:w-16" />
                <div className="mt-2 h-3.5 w-full rounded bg-charcoal/80 sm:mt-5 sm:h-5" />
                <div className="mt-1.5 h-3.5 w-4/5 rounded bg-charcoal/80 sm:mt-2 sm:h-5" />
                <div className="mt-2 h-1.5 w-full rounded bg-charcoal/10 sm:mt-5 sm:h-2" />
                <div className="mt-1.5 h-1.5 w-4/5 rounded bg-charcoal/10 sm:mt-2 sm:h-2" />
                <div className="mt-3 h-6 w-20 rounded-full bg-coral sm:mt-6 sm:h-9 sm:w-28" />
              </div>

              <div className="relative h-28 overflow-hidden rounded-xl bg-gradient-to-br from-[#f4d4c5] via-[#e99b83] to-[#b96854] sm:h-48">
                <motion.div
                  animate={{ scale: [1, 1.12, 1], rotate: [0, 8, 0] }}
                  transition={{ duration: 7, repeat: Infinity }}
                  className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/30 blur-xl sm:h-40 sm:w-40"
                />
                <div className="absolute bottom-0 left-3 h-16 w-12 rounded-t-full bg-[#f8e5d5] sm:left-5 sm:h-28 sm:w-20" />
                <div className="absolute bottom-0 right-4 h-20 w-14 rounded-t-full bg-[#f2d2be] sm:right-8 sm:h-36 sm:w-24" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-charcoal/10 p-2 sm:p-3"
                >
                  <div className="h-4 w-4 rounded-lg bg-coral/20 sm:h-6 sm:w-6" />
                  <div className="mt-2 h-1.5 rounded-full bg-charcoal/20 sm:mt-3 sm:h-2" />
                  <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-charcoal/10 sm:mt-2 sm:h-2" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -bottom-7 -left-5 rounded-2xl border border-charcoal/10 bg-white p-5 shadow-xl sm:-left-8"
          >
            <p className="text-xs font-semibold text-charcoal/50">DESIGN</p>
            <p className="mt-1 font-semibold">Made for people.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
