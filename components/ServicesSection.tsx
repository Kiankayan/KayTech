"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

type Service = {
  number: string;
  title: string;
  description: string;
  href: string;
};

type ServicesSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  services: Service[];
};

export default function ServicesSection({
  eyebrow,
  title,
  description,
  services,
}: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="scroll-mt-24 bg-cream px-6 py-24 md:scroll-mt-0 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
            {eyebrow}
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-charcoal/65">
            {description}
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.number}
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
              <Link
                href={service.href}
                className="group flex min-h-72 flex-col rounded-3xl border border-charcoal/10 bg-white/70 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-terracotta/40 hover:shadow-xl"
              >
                <span className="text-sm font-semibold tracking-widest text-terracotta">
                  {service.number}
                </span>

                <h3 className="mt-12 text-2xl font-semibold tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-4 leading-relaxed text-charcoal/65">
                  {service.description}
                </p>

                <div className="mt-auto flex justify-end pt-8">
                  <span className="text-2xl text-terracotta transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
