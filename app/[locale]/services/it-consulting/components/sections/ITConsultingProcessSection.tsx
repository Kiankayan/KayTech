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

type ProcessStep = {
  title: string;
  description: string;
};

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type ProcessProps = SectionProps & {
  steps: ProcessStep[];
};

type ProcessStepItemProps = {
  step: ProcessStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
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
}: ProcessStepItemProps) {
  const start = index === 0 ? 0 : (index - 0.35) / (total - 1);
  const end = index === total - 1 ? 1 : (index + 0.35) / (total - 1);

  const activation = useTransform(progress, [start, end], [0, 1]);
  const circleScale = useTransform(activation, [0, 1], [1, 1.08]);
  const circleBackground = useTransform(
    activation,
    [0, 1],
    ["#faf8f4", "#d98e72"],
  );
  const circleColor = useTransform(activation, [0, 1], ["#b96854", "#ffffff"]);
  const textActivation = useSpring(activation, {
    stiffness: 35,
    damping: 18,
  });

  const textOpacity = useTransform(textActivation, [0.65, 1], [0, 1]);
  const textY = useTransform(textActivation, [0.65, 1], [18, 0]);

  return (
    <motion.article
      className="relative flex items-start gap-5 md:block"
      whileHover={reducedMotion ? undefined : { y: -8 }}
    >
      <motion.div
        style={
          reducedMotion
            ? undefined
            : {
                scale: circleScale,
                backgroundColor: circleBackground,
                color: circleColor,
              }
        }
        className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-terracotta/40 bg-cream text-lg font-semibold text-terracotta shadow-sm"
      >
        0{index + 1}
      </motion.div>

      <div className="min-w-0 flex-1">
        <motion.h3
          style={
            reducedMotion
              ? undefined
              : {
                  opacity: textOpacity,
                  y: textY,
                }
          }
          className="text-xl font-semibold md:mt-7"
        >
          {step.title}
        </motion.h3>

        <motion.p
          style={
            reducedMotion
              ? undefined
              : {
                  opacity: textOpacity,
                  y: textY,
                }
          }
          className="mt-2 max-w-xs leading-relaxed text-charcoal/65 md:mt-4"
        >
          {step.description}
        </motion.p>
      </div>
    </motion.article>
  );
}

export function ITConsultingProcessSection({
  eyebrow,
  title,
  description,
  steps,
}: ProcessProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end 100%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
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
          <div className="absolute bottom-7 left-7 top-7 w-px bg-charcoal/15 md:hidden" />

          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    scaleY: smoothProgress,
                    transformOrigin: "top",
                  }
            }
            className="absolute bottom-7 left-7 top-7 w-px bg-coral md:hidden"
          />

          <div className="absolute left-0 right-0 top-7 hidden h-px bg-charcoal/15 md:block" />

          <motion.div
            style={
              reducedMotion
                ? undefined
                : {
                    scaleX: smoothProgress,
                    transformOrigin: "left",
                  }
            }
            className="absolute left-0 right-0 top-7 hidden h-px bg-coral md:block"
          />

          {steps.map((step, index) => (
            <ProcessStepItem
              key={step.title}
              step={step}
              index={index}
              total={steps.length}
              progress={smoothProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
