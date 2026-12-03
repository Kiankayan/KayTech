"use client";

import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
} from "react-icons/si";
import type { IconType } from "react-icons";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { LuPalette, LuMonitorSmartphone, LuCpu } from "react-icons/lu";
import { useTranslations } from "next-intl";

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type FeaturesProps = {
  title: string;
  description: string;
  features: {
    title: string;
    description: string;
  }[];
};

type ShowcaseProps = SectionProps & {
  pointOne: string;
  pointTwo: string;
  pointThree: string;
};

type ProcessStep = {
  title: string;
  description: string;
};

type ProcessProps = SectionProps & {
  steps: ProcessStep[];
};

type TechnologiesProps = SectionProps & {
  technologies: string[];
};

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

export function WebFeaturesSection({
  title,
  description,
  features,
}: FeaturesProps) {
  return (
    <section
      id="web-features"
      className="bg-sand/50 px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <h2 className="text-3xl font-semibold md:text-4xl">{title}</h2>

          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            {description}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const icons = [LuPalette, LuMonitorSmartphone, LuCpu];
            const FeatureIcon = icons[index];

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="rounded-2xl border border-charcoal/10 bg-cream p-8 transition-shadow hover:shadow-xl"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-coral/30 bg-coral/10 text-terracotta">
                  <FeatureIcon size={21} />
                </div>

                <h3 className="mt-8 text-xl font-semibold">{feature.title}</h3>

                <p className="mt-4 leading-relaxed text-charcoal/70">
                  {feature.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function WebShowcaseSection({
  eyebrow,
  title,
  description,
  pointOne,
  pointTwo,
  pointThree,
}: ShowcaseProps) {
  return (
    <section className="overflow-hidden bg-cream px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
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

          <div className="mt-10 space-y-5">
            {[pointOne, pointTwo, pointThree].map((point, index) => {
              const icons = [LuPalette, LuMonitorSmartphone, LuCpu];
              const PointIcon = icons[index];

              return (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex items-center gap-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-coral/30 bg-coral/10 text-terracotta">
                    <PointIcon size={19} />
                  </span>
                  <span className="font-medium">{point}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-2xl border border-charcoal/10 bg-white p-3 shadow-2xl sm:p-6"
          >
            <div className="flex items-center gap-2 border-b border-charcoal/10 pb-3 sm:pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#e6c5a8]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#c9d8c5]" />
              <div className="ml-2 h-4 flex-1 rounded-full bg-sand sm:ml-4 sm:h-5" />
            </div>

            <div className="grid grid-cols-2 items-center gap-3 py-3 sm:gap-6 sm:py-8">
              <div>
                <div className="h-2 w-12 rounded-full bg-coral/50 sm:w-16" />
                <div className="mt-2 h-3.5 w-full rounded bg-charcoal/80 sm:mt-5 sm:h-5" />
                <div className="mt-1.5 h-3.5 w-4/5 rounded bg-charcoal/80 sm:mt-2 sm:h-5" />
                <div className="mt-2 h-1.5 w-full rounded bg-charcoal/10 sm:mt-5 sm:h-2" />
                <div className="mt-1.5 h-1.5 w-4/5 rounded bg-charcoal/10 sm:mt-2 sm:h-2" />
                <div className="mt-3 h-6 w-20 rounded-full bg-coral sm:mt-6 sm:h-9 sm:w-28" />
              </div>

              <div className="relative h-28 overflow-hidden rounded-xl bg-gradient-to-br from-[#f4d4c5] via-[#e99b83] to-[#b96854] sm:h-48">
                <motion.div
                  animate={{ scale: [1, 1.12, 1], rotate: [0, 8, 0] }}
                  transition={{ duration: 7, repeat: Infinity }}
                  className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/30 blur-xl sm:h-40 sm:w-40"
                />
                <div className="absolute bottom-0 left-3 h-16 w-12 rounded-t-full bg-[#f8e5d5] sm:left-5 sm:h-28 sm:w-20" />
                <div className="absolute bottom-0 right-4 h-20 w-14 rounded-t-full bg-[#f2d2be] sm:right-8 sm:h-36 sm:w-24" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-charcoal/10 p-2 sm:p-3"
                >
                  <div className="h-4 w-4 rounded-lg bg-coral/20 sm:h-6 sm:w-6" />
                  <div className="mt-2 h-1.5 rounded-full bg-charcoal/20 sm:mt-3 sm:h-2" />
                  <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-charcoal/10 sm:mt-2 sm:h-2" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -bottom-7 -left-5 rounded-2xl border border-charcoal/10 bg-white p-5 shadow-xl sm:-left-8"
          >
            <p className="text-xs font-semibold text-charcoal/50">DESIGN</p>
            <p className="mt-1 font-semibold">Made for people.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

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

const frontendTechnologies = new Set([
  "react",
  "next.js",
  "typescript",
  "javascript",
  "tailwind css",
  "html",
  "css",
]);

function getTechnologyInfo(technology: string): {
  icon: IconType;
  accent: string;
  color: string;
} {
  const styles: Record<
    string,
    { icon: IconType; accent: string; color: string }
  > = {
    react: {
      icon: SiReact,
      accent: "bg-[#e0f5fa]",
      color: "#149eca",
    },
    "next.js": {
      icon: SiNextdotjs,
      accent: "bg-[#eeeeee]",
      color: "#222222",
    },
    typescript: {
      icon: SiTypescript,
      accent: "bg-[#dce9fa]",
      color: "#3178c6",
    },
    "tailwind css": {
      icon: SiTailwindcss,
      accent: "bg-[#d9f5f2]",
      color: "#06b6d4",
    },
    "node.js": {
      icon: SiNodedotjs,
      accent: "bg-[#e3f2df]",
      color: "#43853d",
    },
    express: {
      icon: SiExpress,
      accent: "bg-[#eeeeee]",
      color: "#333333",
    },
    postgresql: {
      icon: SiPostgresql,
      accent: "bg-[#e0ebf5]",
      color: "#336791",
    },
    prisma: {
      icon: SiPrisma,
      accent: "bg-[#e1e9e9]",
      color: "#264b50",
    },
  };

  return (
    styles[technology.toLowerCase()] ?? {
      icon: SiReact,
      accent: "bg-coral/15",
      color: "#b96854",
    }
  );
}

export function WebTechnologiesSection({
  eyebrow,
  title,
  description,
  technologies,
}: TechnologiesProps) {
  const t = useTranslations("WebTechnologies");
  const reducedMotion = useReducedMotion();

  const groups = [
    {
      title: t("frontendTitle"),
      description: t("frontendDescription"),
      items: technologies.filter((technology) =>
        frontendTechnologies.has(technology.toLowerCase()),
      ),
    },
    {
      title: t("backendTitle"),
      description: t("backendDescription"),
      items: technologies.filter(
        (technology) => !frontendTechnologies.has(technology.toLowerCase()),
      ),
    },
  ].filter((group) => group.items.length > 0);

  return (
    <section className="overflow-hidden bg-cream px-6 py-24 md:px-12 lg:px-20 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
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

        <div className="mt-16 space-y-14">
          {groups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {group.items.map((technology, index) => {
                  const info = getTechnologyInfo(technology);

                  return (
                    <motion.article
                      key={technology}
                      initial={reducedMotion ? false : { opacity: 0, y: 25 }}
                      whileInView={
                        reducedMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.5,
                        delay: reducedMotion ? 0 : index * 0.08,
                      }}
                      whileHover={
                        reducedMotion ? undefined : { y: -6, scale: 1.02 }
                      }
                      className="group flex min-h-32 min-w-0 items-center gap-3 rounded-2xl border border-charcoal/10 bg-white p-3 shadow-sm transition-all duration-300 hover:border-coral/40 hover:shadow-lg sm:gap-4 sm:p-6"
                    >
                      <span
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${info.accent}`}
                      >
                        <info.icon
                          className="h-6 w-6"
                          style={{ color: info.color }}
                        />
                      </span>

                      <span className="min-w-0 whitespace-nowrap text-xs font-semibold sm:text-lg">
                        {technology}
                      </span>
                    </motion.article>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
