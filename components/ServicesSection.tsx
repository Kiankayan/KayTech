"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import AnimatedReveal from "@/components/AnimatedReveal";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";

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

const serviceImages = [
  "/images/services/web-development-v3.png",
  "/images/services/system-development.png",
  "/images/services/it-consulting.png",
];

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
            <p className="mt-6 text-lg leading-relaxed text-charcoal/65">
              {description}
            </p>
          </AnimatedSectionHeading>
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
                className="group relative isolate flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-charcoal/10 bg-white/70 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-terracotta/40 hover:shadow-xl"
              >
                <div className="relative -mx-4 -mt-4 mb-6 h-64 overflow-hidden rounded-2xl bg-cream/40">
                  <Image
                    src={serviceImages[index]}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-contain p-0 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cream/35 to-cream" />

                <div className="relative z-10 mt-auto">
                  <span className="text-sm font-semibold tracking-widest text-terracotta">
                    {service.number}
                  </span>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-charcoal">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-charcoal/65">
                    {service.description}
                  </p>

                  <div className="mt-6 flex justify-end">
                    <span className="text-2xl text-terracotta transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
