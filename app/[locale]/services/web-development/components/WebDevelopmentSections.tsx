"use client";

import { motion } from "motion/react";

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type FeaturesProps = {
  title: string;
  description: string;
  features: {
    title: string;
    description: string;
  }[];
};

type ShowcaseProps = SectionProps & {
  pointOne: string;
  pointTwo: string;
  pointThree: string;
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

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export function WebFeaturesSection({
  title,
  description,
  features,
}: FeaturesProps) {
  return (
    <section
      id="web-features"
      className="bg-sand/50 px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>

          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            {description}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="rounded-2xl border border-charcoal/10 bg-cream p-8 transition-shadow hover:shadow-xl"
            >
              <span className="text-sm font-semibold text-terracotta">
                0{index + 1}
              </span>

              <h3 className="mt-8 text-xl font-semibold">{feature.title}</h3>

              <p className="mt-4 leading-relaxed text-charcoal/70">
                {feature.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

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
            {[pointOne, pointTwo, pointThree].map((point, index) => (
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
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-2xl border border-charcoal/10 bg-white p-4 shadow-2xl sm:p-6"
          >
            <div className="flex items-center gap-2 border-b border-charcoal/10 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e6c5a8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c9d8c5]" />
              <div className="ml-4 h-5 flex-1 rounded-full bg-sand" />
            </div>

            <div className="grid gap-6 py-8 sm:grid-cols-2 sm:items-center">
              <div>
                <div className="h-2 w-16 rounded-full bg-coral/50" />
                <div className="mt-5 h-5 w-full rounded bg-charcoal/80" />
                <div className="mt-2 h-5 w-4/5 rounded bg-charcoal/80" />
                <div className="mt-5 h-2 w-full rounded bg-charcoal/10" />
                <div className="mt-2 h-2 w-4/5 rounded bg-charcoal/10" />
                <div className="mt-6 h-9 w-28 rounded-full bg-coral" />
              </div>

              <div className="relative h-48 overflow-hidden rounded-xl bg-gradient-to-br from-[#f4d4c5] via-[#e99b83] to-[#b96854]">
                <motion.div
                  animate={{ scale: [1, 1.12, 1], rotate: [0, 8, 0] }}
                  transition={{ duration: 7, repeat: Infinity }}
                  className="absolute -right-6 -top-8 h-40 w-40 rounded-full bg-white/30 blur-xl"
                />
                <div className="absolute bottom-0 left-5 h-28 w-20 rounded-t-full bg-[#f8e5d5]" />
                <div className="absolute bottom-0 right-8 h-36 w-24 rounded-t-full bg-[#f2d2be]" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-charcoal/10 p-3"
                >
                  <div className="h-6 w-6 rounded-lg bg-coral/20" />
                  <div className="mt-3 h-2 rounded-full bg-charcoal/20" />
                  <div className="mt-2 h-2 w-3/4 rounded-full bg-charcoal/10" />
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

export function WebProcessSection({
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

export function WebTechnologiesSection({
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
