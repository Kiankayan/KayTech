"use client";

import { motion } from "motion/react";
import { LuLayoutDashboard, LuWorkflow, LuTrendingUp } from "react-icons/lu";

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type ShowcaseProps = SectionProps & {
  pointOne: string;
  pointTwo: string;
  pointThree: string;
  demoLabel: string;
};

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export function SystemShowcaseSection({
  eyebrow,
  title,
  description,
  pointOne,
  pointTwo,
  pointThree,
  demoLabel,
}: ShowcaseProps) {
  const points = [pointOne, pointTwo, pointThree];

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
            {points.map((point, index) => {
              const icons = [LuLayoutDashboard, LuWorkflow, LuTrendingUp];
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
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta">
                    <PointIcon size={18} />
                  </span>
                  <span className="font-medium">{point}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-charcoal/10 px-4 py-3 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e6c5a8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c9d8c5]" />
              </div>
              <span className="text-xs font-medium text-charcoal/40">
                {demoLabel}
              </span>
            </div>

            <div className="grid min-h-[220px] grid-cols-[68px_1fr] sm:min-h-[340px] sm:grid-cols-[115px_1fr]">
              <div className="space-y-3 bg-charcoal p-2.5 sm:space-y-5 sm:p-5">
                <div className="h-7 w-7 rounded-lg bg-coral" />
                <div className="h-2 w-full rounded-full bg-white/70" />
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
                <div className="h-2 w-full rounded-full bg-white/25" />
                <div className="h-2 w-3/4 rounded-full bg-white/25" />
                <div className="mt-5 h-2 w-full rounded-full bg-white/25 sm:mt-8" />
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
              </div>

              <div className="min-w-0 bg-[#FAF8F5] p-2 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="h-3 w-24 rounded-full bg-charcoal/80 sm:w-32" />
                    <div className="mt-1.5 h-2 w-16 rounded-full bg-charcoal/15 sm:mt-2" />
                  </div>
                  <div className="h-7 w-7 rounded-full bg-coral/20 sm:h-8 sm:w-8" />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-3 sm:gap-3">
                  {[
                    { label: "Projects", value: "24" },
                    { label: "Tasks", value: "86" },
                    { label: "Progress", value: "78%" },
                  ].map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`rounded-xl border border-charcoal/5 bg-white p-2 sm:p-3 ${
                        index === 2 ? "col-span-2 sm:col-span-1" : ""
                      }`}
                    >
                      <p className="text-[10px] text-charcoal/45">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-lg font-semibold text-charcoal sm:mt-2 sm:text-xl">
                        {stat.value}
                      </p>
                      <div className="mt-1 h-1 rounded-full bg-sand sm:mt-2 sm:h-1.5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${45 + index * 20}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                            delay: 0.3 + index * 0.15,
                          }}
                          className="h-full rounded-full bg-coral"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-charcoal/5 bg-white p-2 sm:mt-5 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-24 rounded-full bg-charcoal/60" />
                    <div className="h-2 w-10 rounded-full bg-coral/40" />
                  </div>
                  <div className="mt-3 flex h-10 items-end gap-1.5 sm:mt-5 sm:h-24 sm:gap-2">
                    {[38, 58, 45, 75, 55, 88, 68, 96, 72, 84].map(
                      (height, index) => (
                        <motion.div
                          key={index}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${height}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.7,
                            delay: index * 0.06,
                          }}
                          className="flex-1 rounded-t-sm bg-coral/70"
                        />
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-2 flex gap-3 sm:mt-4">
                  <div className="h-2 flex-1 rounded-full bg-charcoal/10" />
                  <div className="h-2 w-1/4 rounded-full bg-charcoal/10" />
                </div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-3 rounded-xl border border-charcoal/10 bg-white px-4 py-3 shadow-xl sm:-bottom-6 sm:-left-8 sm:px-5 sm:py-4"
          >
            <p className="text-xs font-semibold text-charcoal/45">
              SYSTEM STATUS
            </p>
            <div className="mt-1.5 flex items-center gap-2 sm:mt-2">
              <span className="h-2 w-2 rounded-full bg-[#78a77b]" />
              <span className="text-sm font-semibold">All systems running</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
