"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type ProcessStep = {
  title: string;
  description: string;
};

type ProcessProps = SectionProps & {
  steps: ProcessStep[];
};

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

function ProcessStepItem({
  step,
  index,
  total,
  progress,
  reducedMotion,
}: {
  step: ProcessStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = index === 0 ? 0 : (index - 0.35) / (total - 1);
  const end = index === total - 1 ? 1 : (index + 0.35) / (total - 1);

  const activation = useTransform(progress, [start, end], [0, 1]);

  const textActivation = useSpring(activation, {
    stiffness: 35,
    damping: 18,
  });

  const textOpacity = useTransform(textActivation, [0.65, 1], [0, 1]);
  const textY = useTransform(textActivation, [0.65, 1], [18, 0]);

  const scale = useTransform(activation, [0, 1], [1, 1.12]);
  const backgroundColor = useTransform(
    activation,
    [0, 1],
    ["#f8f5ef", "#d98f73"],
  );
  const color = useTransform(activation, [0, 1], ["#b96854", "#ffffff"]);

  const segmentProgress = useTransform(
    progress,
    [index / Math.max(total - 1, 1), (index + 1) / Math.max(total - 1, 1)],
    [0, 1],
  );

  const finalTailProgress = useTransform(progress, [0.85, 1], [0, 1]);
  const isLastStep = index === total - 1;

  return (
    <motion.article
      className="relative grid grid-cols-[56px_minmax(0,1fr)] items-start gap-x-5 md:block"
      whileHover={reducedMotion ? undefined : { y: -8 }}
    >
      <div
        className={`absolute left-[27px] z-0 w-px bg-charcoal/15 md:hidden ${
          isLastStep ? "top-7 h-[66px]" : "top-7 h-[calc(100%+40px)]"
        }`}
      />

      <motion.div
        className={`absolute left-[27px] z-0 w-px origin-top bg-coral md:hidden ${
          isLastStep ? "top-7 h-[66px]" : "top-7 h-[calc(100%+40px)]"
        }`}
        style={{
          scaleY: reducedMotion
            ? 1
            : isLastStep
              ? finalTailProgress
              : segmentProgress,
        }}
      />

      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                scale,
                backgroundColor,
                color,
              }
        }
        className="relative z-20 flex h-14 w-14 items-center justify-center rounded-full border border-coral/30 bg-cream text-lg font-semibold text-terracotta shadow-sm"
      >
        0{index + 1}
      </motion.div>

      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                opacity: textOpacity,
                y: textY,
              }
        }
        className="relative z-10 pt-1 md:pt-0"
      >
        <h3 className="text-xl font-semibold md:mt-8">{step.title}</h3>

        <p className="mt-2 leading-relaxed text-charcoal/70 md:mt-4">
          {step.description}
        </p>
      </motion.div>
    </motion.article>
  );
}

export function WebProcessSection({
  eyebrow,
  title,
  description,
  steps,
}: ProcessProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end 100%"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section
      ref={sectionRef}
      className="bg-sand/50 px-6 py-24 md:px-12 lg:px-20 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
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
        </motion.div>

        <div className="relative mt-20 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-charcoal/15 md:block" />

          <motion.div
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-coral md:block"
            style={{
              scaleX: reducedMotion ? 1 : progress,
            }}
          />

          {steps.map((step, index) => (
            <ProcessStepItem
              key={step.title}
              step={step}
              index={index}
              total={steps.length}
              progress={progress}
              reducedMotion={!!reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
