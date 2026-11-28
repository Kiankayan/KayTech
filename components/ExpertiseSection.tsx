"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";

type ExpertiseItem = {
  number: string;
  title: string;
  description: string;
  technologies: string[];
};

type ExpertiseSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: ExpertiseItem[];
};

export default function ExpertiseSection({
  eyebrow,
  title,
  description,
  items,
}: ExpertiseSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="expertise" className="bg-sand px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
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

          <motion.div
            className="relative isolate"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <div className="absolute -bottom-6 -right-6 -z-10 h-40 w-40 rounded-3xl bg-terracotta/20" />

            <div className="relative z-10 h-[260px] overflow-hidden rounded-3xl sm:h-[340px] lg:h-[400px]">
              <Image
                src="/images/expertise-development.jpg"
                alt="Modern arbetsmiljö för mjukvaruutveckling"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <motion.article
              key={item.number}
              className="rounded-2xl border border-charcoal/10 bg-cream p-8"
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
              <span className="text-sm font-semibold tracking-widest text-terracotta">
                {item.number}
              </span>

              <h3 className="mt-8 text-2xl font-semibold">{item.title}</h3>

              <p className="mt-4 leading-relaxed text-charcoal/70">
                {item.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {item.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-charcoal/10 px-3 py-1.5 text-sm text-charcoal/70"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
