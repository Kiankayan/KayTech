"use client";

import AnimatedHeading from "@/components/AnimatedHeading";
import AnimatedReveal from "@/components/AnimatedReveal";

type HomeHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
  servicesText: string;
};

export default function HomeHero({
  eyebrow,
  title,
  description,
  buttonText,
  servicesText,
}: HomeHeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden bg-charcoal text-white"
    >
      <div className="absolute inset-0">
        <video
          className="h-full w-full object-cover"
          src="/videos/kaytech-hero.mp4"
          poster="/images/kaytech-hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <div className="absolute inset-0 bg-charcoal/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-20 lg:px-12">
        <div className="max-w-3xl">
          <AnimatedReveal delay={0.1}>
            <p className="mb-8 text-sm font-semibold uppercase tracking-[0.3em] text-coral">
              {eyebrow}
            </p>
          </AnimatedReveal>

          <AnimatedHeading className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
            {title}
            <span className="text-coral">.</span>
          </AnimatedHeading>

          <AnimatedReveal delay={0.35}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {description}
            </p>
          </AnimatedReveal>

          <AnimatedReveal delay={0.55}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-charcoal"
              >
                {buttonText} →
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white transition hover:border-coral hover:bg-white/10"
              >
                {servicesText}
              </a>
            </div>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
