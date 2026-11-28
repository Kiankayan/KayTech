"use client";

import Link from "next/link";
import { motion } from "motion/react";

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

type ProcessStep = {
  title: string;
  description: string;
};

type ProcessProps = SectionProps & {
  steps: ProcessStep[];
};

type TechnologiesProps = SectionProps & {
  technologies: string[];
};

type CTAProps = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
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
            {points.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex items-center gap-4"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coral/15 text-sm font-semibold text-terracotta">
                  0{index + 1}
                </span>
                <span className="font-medium">{point}</span>
              </motion.div>
            ))}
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
            <div className="flex items-center justify-between border-b border-charcoal/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e6c5a8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c9d8c5]" />
              </div>
              <span className="text-xs font-medium text-charcoal/40">
                {demoLabel}
              </span>
            </div>

            <div className="grid min-h-[340px] grid-cols-[76px_1fr] sm:grid-cols-[115px_1fr]">
              <div className="space-y-5 bg-charcoal p-3 sm:p-5">
                <div className="h-7 w-7 rounded-lg bg-coral" />
                <div className="h-2 w-full rounded-full bg-white/70" />
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
                <div className="h-2 w-full rounded-full bg-white/25" />
                <div className="h-2 w-3/4 rounded-full bg-white/25" />
                <div className="mt-8 h-2 w-full rounded-full bg-white/25" />
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
              </div>

              <div className="min-w-0 bg-[#FAF8F5] p-4 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="h-3 w-24 rounded-full bg-charcoal/80 sm:w-32" />
                    <div className="mt-2 h-2 w-16 rounded-full bg-charcoal/15" />
                  </div>
                  <div className="h-8 w-8 rounded-full bg-coral/20" />
                </div>

                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { label: "Projects", value: "24" },
                    { label: "Tasks", value: "86" },
                    { label: "Progress", value: "78%" },
                  ].map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`rounded-xl border border-charcoal/5 bg-white p-3 ${
                        index === 2 ? "col-span-2 sm:col-span-1" : ""
                      }`}
                    >
                      <p className="text-[10px] text-charcoal/45">
                        {stat.label}
                      </p>
                      <p className="mt-2 text-xl font-semibold text-charcoal">
                        {stat.value}
                      </p>
                      <div className="mt-2 h-1.5 rounded-full bg-sand">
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

                <div className="mt-5 rounded-xl border border-charcoal/5 bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-24 rounded-full bg-charcoal/60" />
                    <div className="h-2 w-10 rounded-full bg-coral/40" />
                  </div>

                  <div className="mt-5 flex h-24 items-end gap-2">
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

                <div className="mt-4 flex gap-3">
                  <div className="h-2 flex-1 rounded-full bg-charcoal/10" />
                  <div className="h-2 w-1/4 rounded-full bg-charcoal/10" />
                </div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-4 rounded-xl border border-charcoal/10 bg-white px-5 py-4 shadow-xl sm:-left-8"
          >
            <p className="text-xs font-semibold text-charcoal/45">
              SYSTEM STATUS
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#78a77b]" />
              <span className="text-sm font-semibold">All systems running</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function SystemProcessSection({
  eyebrow,
  title,
  description,
  steps,
}: ProcessProps) {
  return (
    <section className="bg-sand/50 px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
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
        </motion.div>

        <div className="relative mt-20 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-charcoal/15 md:block" />

          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="relative"
            >
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-coral/30 bg-cream text-lg font-semibold text-terracotta shadow-sm">
                0{index + 1}
              </div>

              <h3 className="mt-7 text-xl font-semibold">{step.title}</h3>

              <p className="mt-4 leading-relaxed text-charcoal/65">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SystemTechnologiesSection({
  eyebrow,
  title,
  description,
  technologies,
}: TechnologiesProps) {
  return (
    <section className="bg-cream px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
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
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {technologies.map((technology, index) => (
            <motion.div
              key={technology}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -7, scale: 1.03 }}
              className="flex min-h-28 items-center justify-center rounded-2xl border border-charcoal/10 bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-xl"
            >
              <span className="text-lg font-semibold">{technology}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SystemDevelopmentCTA({
  locale,
  eyebrow,
  title,
  description,
  buttonText,
}: CTAProps) {
  return (
    <section className="bg-charcoal px-6 py-24 text-white md:px-12 lg:px-20 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#F3E6DC] px-8 py-16 text-charcoal sm:px-14 sm:py-20 lg:px-20"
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

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/65">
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
          className="pointer-events-none absolute -bottom-32 -right-16 hidden h-80 w-80 rounded-full border border-terracotta/20 lg:block"
        />
      </motion.div>
    </section>
  );
}
