"use client";

import { motion, useReducedMotion } from "motion/react";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";
import ApproachGrowthChart from "@/components/approach/ApproachGrowthChart";

type ApproachStep = {
  number: string;
  title: string;
  description: string;
};

type ApproachSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  steps: ApproachStep[];
};

export default function ApproachSection({
  eyebrow,
  title,
  description,
  steps,
}: ApproachSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="approach" className="bg-cream px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <div className="max-w-3xl">
            <AnimatedSectionHeading>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
                {eyebrow}
              </p>
            </AnimatedSectionHeading>

            <AnimatedSectionHeading delay={0.15}>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            </AnimatedSectionHeading>

            <AnimatedSectionHeading delay={0.3}>
              <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
                {description}
              </p>
            </AnimatedSectionHeading>
          </div>

          <ApproachGrowthChart
            steps={steps}
            shouldReduceMotion={shouldReduceMotion ?? false}
          />
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              className="rounded-2xl border border-charcoal/10 bg-sand p-8"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1.2,
                delay: shouldReduceMotion ? 0 : index * 0.4,
                ease: "easeOut",
              }}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#C8795D] bg-[#F4E9DE] text-sm font-semibold text-[#A85F47]">
                {step.number}
              </span>

              <h3 className="mt-8 text-2xl font-semibold">{step.title}</h3>

              <p className="mt-4 leading-relaxed text-charcoal/70">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
