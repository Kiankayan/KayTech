"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

type StatisticsSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  languages: string;
  serviceAreas: string;
  responsive: string;
  availability: string;
  demoLabel: string;
};

const statistics = [
  { value: 2, suffix: "", label: "languages" },
  { value: 3, suffix: "", label: "serviceAreas" },
  { value: 100, suffix: "%", label: "responsive" },
  { value: 24, suffix: "/7", label: "availability" },
] as const;

function AnimatedNumber({
  value,
  suffix,
  shouldReduceMotion,
  isInView,
}: {
  value: number;
  suffix: string;
  shouldReduceMotion: boolean | null;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      setCount(value);
      return;
    }

    let frame = 0;
    const duration = 2200;
    let startTime: number | null = null;

    const animate = (time: number) => {
      if (startTime === null) startTime = time;

      const progress = Math.min((time - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(easedProgress * value));

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);
  }, [value, shouldReduceMotion, isInView]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function StatisticsSection({
  eyebrow,
  title,
  description,
  languages,
  serviceAreas,
  responsive,
  availability,
  demoLabel,
}: StatisticsSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const statisticsRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(statisticsRef, {
    once: true,
    amount: 0.4,
  });

  const labels = {
    languages,
    serviceAreas,
    responsive,
    availability,
  };

  return (
    <section className="bg-sand px-6 py-20 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
            {eyebrow}
          </p>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>

          <p className="mt-5 text-lg leading-relaxed text-charcoal/70">
            {description}
          </p>
        </motion.div>

        <div
          ref={statisticsRef}
          className="mt-16 grid grid-cols-2 gap-y-10 md:grid-cols-4 md:gap-0"
        >
          {statistics.map((statistic, index) => (
            <motion.div
              key={statistic.label}
              className="flex flex-col items-center px-4 text-center md:border-r md:border-charcoal/15 md:last:border-r-0"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.7,
                delay: shouldReduceMotion ? 0 : index * 0.12,
                ease: "easeOut",
              }}
            >
              <p className="text-4xl font-semibold tracking-tight text-terracotta sm:text-5xl lg:text-6xl">
                <AnimatedNumber
                  value={statistic.value}
                  suffix={statistic.suffix}
                  shouldReduceMotion={shouldReduceMotion}
                  isInView={isInView}
                />
              </p>

              <p className="mt-3 text-sm font-medium text-charcoal/70 sm:text-base">
                {labels[statistic.label]}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-charcoal/50">
          {demoLabel}
        </p>
      </div>
    </section>
  );
}
