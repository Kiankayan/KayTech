"use client";

import { motion, useReducedMotion } from "motion/react";

type Value = {
  number: string;
  title: string;
  description: string;
};

type AboutSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  values: Value[];
};

export default function AboutSection({
  eyebrow,
  title,
  description,
  values,
}: AboutSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="about"
      className="scroll-mt-24 bg-sand px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div
            variants={reveal}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView={shouldReduceMotion ? undefined : "visible"}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
              {eyebrow}
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/70">
              {description}
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 35 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-3xl bg-coral/30" />

            <img
              src="/images/kaytech-about.jpg"
              alt="A team collaborating on a digital project"
              className="relative z-10 aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
            />
          </motion.div>
        </div>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {values.map((value, index) => (
            <motion.article
              key={value.number}
              className="rounded-2xl border border-charcoal/10 bg-cream p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: shouldReduceMotion ? 0 : index * 0.15,
                ease: "easeOut",
              }}
            >
              <span className="text-sm font-semibold tracking-widest text-terracotta">
                {value.number}
              </span>

              <h3 className="mt-6 text-xl font-semibold">{value.title}</h3>

              <p className="mt-3 leading-relaxed text-charcoal/65">
                {value.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
