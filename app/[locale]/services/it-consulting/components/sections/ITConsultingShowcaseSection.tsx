"use client";

import { motion } from "motion/react";
import { ListChecks, Network, Workflow } from "lucide-react";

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
            {points.map((point, index) => {
              const icons = [ListChecks, Network, Workflow];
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
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E2D9] text-terracotta">
                    <PointIcon size={18} />
                  </span>
                  <span className="font-medium">{point}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          animate={{ y: [0, -10, 0] }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-charcoal/10 px-3 py-2.5 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9C6A8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-terracotta/50" />
              </div>

              <span className="text-[9px] font-medium text-charcoal/40 sm:text-xs">
                {demoLabel}
              </span>
            </div>

            <div className="bg-[#F8F7F3] p-1.5 sm:p-8">
              <div className="mb-2 flex items-center justify-between sm:mb-7">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-widest text-charcoal/40 sm:text-xs">
                    Architecture overview
                  </p>
                  <p className="mt-0.5 text-sm font-semibold sm:mt-1 sm:text-lg">
                    Digital ecosystem
                  </p>
                </div>

                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sand text-[10px] font-semibold text-terracotta sm:h-10 sm:w-10 sm:rounded-xl sm:text-sm">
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
                      className="flex items-center gap-2.5 rounded-xl border border-charcoal/10 bg-white p-2 shadow-sm sm:gap-4 sm:p-4"
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sand text-[10px] font-semibold text-terracotta sm:h-11 sm:w-11 sm:text-sm">
                        {layer.icon}
                      </div>

                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-charcoal sm:text-sm">
                          {layer.label}
                        </p>
                        <p className="mt-0.5 text-[9px] leading-tight text-charcoal/50 sm:mt-1 sm:text-xs">
                          {layer.detail}
                        </p>
                      </div>

                      <div className="ml-auto hidden h-2 w-2 rounded-full bg-coral sm:block" />
                    </motion.div>

                    {index < architectureLayers.length - 1 && (
                      <div className="flex h-2.5 justify-center sm:h-8">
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

              <div className="mt-2 flex items-center justify-between rounded-lg bg-sand px-2.5 py-1.5 sm:mt-6 sm:rounded-xl sm:px-4 sm:py-3">
                <span className="text-[9px] font-medium text-terracotta sm:text-xs">
                  Connected architecture
                </span>
                <span className="text-[9px] font-semibold text-terracotta sm:text-xs">
                  4 layers
                </span>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-2 rounded-xl border border-charcoal/10 bg-white px-2.5 py-2.5 shadow-xl sm:-bottom-6 sm:-left-8 sm:px-5 sm:py-4"
          >
            <p className="text-[9px] font-semibold text-charcoal/45 sm:text-xs">
              TECHNICAL STRATEGY
            </p>
            <div className="mt-1 flex items-center gap-2 sm:mt-2">
              <span className="h-2 w-2 rounded-full bg-coral" />
              <span className="text-[11px] font-semibold sm:text-sm">
                Built for the future
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
