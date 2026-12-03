"use client";

import Link from "next/link";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";

type HomeContactSectionProps = {
  locale: string;
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
  emailLabel: string;
  availability: string;
};

export default function HomeContactSection({
  locale,
  eyebrow,
  title,
  description,
  buttonText,
  emailLabel,
  availability,
}: HomeContactSectionProps) {
  return (
    <section
      id="contact"
      className="scroll-mt-24 md:scroll-mt-0 relative overflow-hidden bg-charcoal px-6 py-24 text-white lg:px-12 lg:py-32"
    >
      <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-terracotta/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <AnimatedSectionHeading>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-coral">
              {eyebrow}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-7xl">
              {title}
              <span className="text-coral">.</span>
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">
              {description}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.45}>
            <Link
              href={`/${locale}/contact`}
              className="mt-10 inline-flex items-center gap-4 rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:translate-x-2 hover:bg-white hover:text-charcoal"
            >
              {buttonText}
              <span className="text-xl">→</span>
            </Link>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.6}>
            <p className="mt-8 text-sm text-white/50">{emailLabel}</p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.75}>
            <p className="mt-2 text-sm text-white/70">{availability}</p>
          </AnimatedSectionHeading>
        </div>
      </div>
    </section>
  );
}
