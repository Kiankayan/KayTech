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

export function ITConsultingShowcaseSection({
  eyebrow,
  title,
  description,
  pointOne,
  pointTwo,
  pointThree,
  demoLabel,
}: ShowcaseProps) {
  const points = [pointOne, pointTwo, pointThree];

  const architectureLayers = [
    {
      label: "User Experience",
      detail: "Web applications · Interfaces",
      icon: "01",
    },
    {
      label: "Application Layer",
      detail: "Business logic · APIs",
      icon: "02",
    },
    {
      label: "Data Layer",
      detail: "Databases · Data services",
      icon: "03",
    },
    {
      label: "Infrastructure",
      detail: "Cloud · Deployment · Security",
      icon: "04",
    },
  ];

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
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E2D9] text-sm font-semibold text-terracotta">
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
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9C6A8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-terracotta/50" />
              </div>

              <span className="text-xs font-medium text-charcoal/40">
                {demoLabel}
              </span>
            </div>

            <div className="bg-[#F8F7F3] p-5 sm:p-8">
              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-charcoal/40">
                    Architecture overview
                  </p>
                  <p className="mt-1 text-lg font-semibold">
                    Digital ecosystem
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-sm font-semibold text-terracotta">
                  KT
                </div>
              </div>

              <div className="space-y-0">
                {architectureLayers.map((layer, index) => (
                  <div key={layer.label}>
                    <motion.div
                      initial={{ opacity: 0, x: 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.15,
                      }}
                      className="flex items-center gap-4 rounded-xl border border-charcoal/10 bg-white p-4 shadow-sm"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sand text-sm font-semibold text-terracotta">
                        {layer.icon}
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-charcoal">
                          {layer.label}
                        </p>
                        <p className="mt-1 text-xs text-charcoal/50">
                          {layer.detail}
                        </p>
                      </div>

                      <div className="ml-auto hidden h-2 w-2 rounded-full bg-coral sm:block" />
                    </motion.div>

                    {index < architectureLayers.length - 1 && (
                      <div className="flex h-8 justify-center">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: "100%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.15 }}
                          className="w-px bg-terracotta/40"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-sand px-4 py-3">
                <span className="text-xs font-medium text-terracotta">
                  Connected architecture
                </span>
                <span className="text-xs font-semibold text-terracotta">
                  4 layers
                </span>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-4 rounded-xl border border-charcoal/10 bg-white px-5 py-4 shadow-xl sm:-left-8"
          >
            <p className="text-xs font-semibold text-charcoal/45">
              TECHNICAL STRATEGY
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-coral" />
              <span className="text-sm font-semibold">
                Built for the future
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function ITConsultingProcessSection({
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
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-terracotta/40 md:block" />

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
              <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-terracotta/40 bg-cream text-lg font-semibold text-terracotta shadow-sm">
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

export function ITConsultingTechnologiesSection({
  eyebrow,
  title,
  description,
  technologies,
}: TechnologiesProps) {
  const groups = [
    {
      title: "Frontend",
      items: technologies.slice(0, 3),
    },
    {
      title: "Backend & APIs",
      items: technologies.slice(3, 6),
    },
    {
      title: "Infrastructure & Tools",
      items: technologies.slice(6),
    },
  ];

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

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="rounded-2xl border border-charcoal/10 bg-white p-7 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-sand text-xs font-semibold text-terracotta">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-semibold">{group.title}</h3>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {group.items.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-charcoal/10 bg-cream px-4 py-2 text-sm font-medium text-charcoal/75"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ITConsultingCTA({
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
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-sand px-8 py-16 text-charcoal sm:px-14 sm:py-20 lg:px-20"
      >
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-coral/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-terracotta/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-terracotta">
            {eyebrow}
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {title}
            <span className="text-terracotta">.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/65">
            {description}
          </p>

          <Link
            href={`/${locale}/contact`}
            className="mt-10 inline-flex items-center gap-4 rounded-full bg-terracotta px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-charcoal"
          >
            {buttonText}
            <span className="text-lg">→</span>
          </Link>
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -bottom-32 -right-16 hidden h-80 w-80 rounded-full border border-terracotta/30 lg:block"
        />
      </motion.div>
    </section>
  );
}
