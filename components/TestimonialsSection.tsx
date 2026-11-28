"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

type TestimonialsSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  demoLabel: string;
  testimonials: Testimonial[];
};

export default function TestimonialsSection({
  eyebrow,
  title,
  description,
  demoLabel,
  testimonials,
}: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const shouldReduceMotion = useReducedMotion();

  const currentTestimonial = testimonials[activeIndex];

  const showPrevious = () => {
    setDirection(-1);
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setDirection(1);
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1,
    );
  };

  const showTestimonial = (index: number) => {
    if (index === activeIndex) return;

    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="bg-cream px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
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
          className="relative isolate mt-16"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1.2,
            delay: 0,
            ease: "easeOut",
          }}
        >
          <div className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-3xl bg-terracotta/20" />

          <div className="relative z-10 rounded-3xl border border-charcoal/10 bg-sand p-8 lg:p-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta">
              {demoLabel}
            </p>

            <div className="mt-8 grid gap-10 md:grid-cols-[1fr_auto] md:items-center">
              <div className="min-w-0 overflow-hidden">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <motion.div
                    key={activeIndex}
                    custom={direction}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction * 80 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction * -80 }
                    }
                    transition={{
                      duration: shouldReduceMotion ? 0.2 : 0.45,
                      ease: "easeInOut",
                    }}
                  >
                    <p className="text-2xl leading-relaxed sm:text-3xl">
                      “{currentTestimonial.quote}”
                    </p>

                    <div className="mt-10 flex items-center gap-4">
                      <img
                        src={currentTestimonial.image}
                        alt=""
                        className="h-36 w-36 shrink-0 rounded-full object-cover"
                      />

                      <div>
                        <p className="font-semibold">
                          {currentTestimonial.name}
                        </p>
                        <p className="mt-1 text-sm text-charcoal/60">
                          {currentTestimonial.role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous testimonial"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-charcoal/20 transition hover:bg-charcoal hover:text-white"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next testimonial"
                  className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-charcoal/20 transition hover:bg-charcoal hover:text-white"
                >
                  →
                </button>
              </div>
            </div>

            <div className="mt-10 flex gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={() => showTestimonial(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-1.5 rounded-full transition-all ${
                    activeIndex === index
                      ? "w-10 bg-terracotta"
                      : "w-5 bg-charcoal/20"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
