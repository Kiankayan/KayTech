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
import { useTranslations } from "next-intl";
import {
  Search,
  Network,
  ListChecks,
  Workflow,
  Lightbulb,
  Code2,
  Compass,
} from "lucide-react";

type FeaturesProps = {
  title: string;
  description: string;
  features: {
    title: string;
    description: string;
  }[];
};

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type ShowcaseProps = SectionProps & {
  pointOne: string;
  pointTwo: string;
  pointThree: string;
  demoLabel: string;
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

export function ITConsultingFeaturesSection({
  title,
  description,
  features,
}: FeaturesProps) {
  return (
    <section
      id="consulting-services"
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
            const icons = [Lightbulb, Code2, Compass];
            const FeatureIcon = icons[index];

            return (
              <motion.article
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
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

export function ITConsultingShowcaseSection({
  eyebrow,
  title,
  description,
  pointOne,
  pointTwo,
  pointThree,
  demoLabel,
}: ShowcaseProps) {
  const points = [pointOne, pointTwo, pointThree];

  const architectureLayers = [
    {
      label: "User Experience",
      detail: "Web applications · Interfaces",
      icon: "01",
    },
    {
      label: "Application Layer",
      detail: "Business logic · APIs",
      icon: "02",
    },
    {
      label: "Data Layer",
      detail: "Databases · Data services",
      icon: "03",
    },
    {
      label: "Infrastructure",
      detail: "Cloud · Deployment · Security",
      icon: "04",
    },
  ];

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
            {points.map((point, index) => {
              const icons = [ListChecks, Network, Workflow];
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
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E2D9] text-terracotta">
                    <PointIcon size={18} />
                  </span>
                  <span className="font-medium">{point}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          animate={{ y: [0, -10, 0] }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            opacity: { duration: 0.8 },
            scale: { duration: 0.8 },
            y: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-charcoal/10 px-3 py-2.5 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D9C6A8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-terracotta/50" />
              </div>

              <span className="text-[9px] font-medium text-charcoal/40 sm:text-xs">
                {demoLabel}
              </span>
            </div>

            <div className="bg-[#F8F7F3] p-1.5 sm:p-8">
              <div className="mb-2 flex items-center justify-between sm:mb-7">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-widest text-charcoal/40 sm:text-xs">
                    Architecture overview
                  </p>
                  <p className="mt-0.5 text-sm font-semibold sm:mt-1 sm:text-lg">
                    Digital ecosystem
                  </p>
                </div>

                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sand text-[10px] font-semibold text-terracotta sm:h-10 sm:w-10 sm:rounded-xl sm:text-sm">
                  KT
                </div>
              </div>

              <div className="space-y-0">
                {architectureLayers.map((layer, index) => (
                  <div key={layer.label}>
                    <motion.div
                      initial={{ opacity: 0, x: 25 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.15,
                      }}
                      className="flex items-center gap-2.5 rounded-xl border border-charcoal/10 bg-white p-2 shadow-sm sm:gap-4 sm:p-4"
                    >
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sand text-[10px] font-semibold text-terracotta sm:h-11 sm:w-11 sm:text-sm">
                        {layer.icon}
                      </div>

                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-charcoal sm:text-sm">
                          {layer.label}
                        </p>
                        <p className="mt-0.5 text-[9px] leading-tight text-charcoal/50 sm:mt-1 sm:text-xs">
                          {layer.detail}
                        </p>
                      </div>

                      <div className="ml-auto hidden h-2 w-2 rounded-full bg-coral sm:block" />
                    </motion.div>

                    {index < architectureLayers.length - 1 && (
                      <div className="flex h-2.5 justify-center sm:h-8">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: "100%" }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.15 }}
                          className="w-px bg-terracotta/40"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between rounded-lg bg-sand px-2.5 py-1.5 sm:mt-6 sm:rounded-xl sm:px-4 sm:py-3">
                <span className="text-[9px] font-medium text-terracotta sm:text-xs">
                  Connected architecture
                </span>
                <span className="text-[9px] font-semibold text-terracotta sm:text-xs">
                  4 layers
                </span>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 -left-2 rounded-xl border border-charcoal/10 bg-white px-2.5 py-2.5 shadow-xl sm:-bottom-6 sm:-left-8 sm:px-5 sm:py-4"
          >
            <p className="text-[9px] font-semibold text-charcoal/45 sm:text-xs">
              TECHNICAL STRATEGY
            </p>
            <div className="mt-1 flex items-center gap-2 sm:mt-2">
              <span className="h-2 w-2 rounded-full bg-coral" />
              <span className="text-[11px] font-semibold sm:text-sm">
                Built for the future
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

type ProcessStepItemProps = {
  step: ProcessStep;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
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

export function ITConsultingTechnologiesSection({
  eyebrow,
  title,
  description,
}: TechnologiesProps) {
  const t = useTranslations("ITConsultingTechnologies");

  const benefits = [
    {
      number: "01",
      title: t("benefitOneTitle"),
      description: t("benefitOneDescription"),
      detail: t("benefitOneDetail"),
      icon: Search,
    },
    {
      number: "02",
      title: t("benefitTwoTitle"),
      description: t("benefitTwoDescription"),
      detail: t("benefitTwoDetail"),
      icon: Network,
    },
    {
      number: "03",
      title: t("benefitThreeTitle"),
      description: t("benefitThreeDescription"),
      detail: t("benefitThreeDetail"),
      icon: ListChecks,
    },
    {
      number: "04",
      title: t("benefitFourTitle"),
      description: t("benefitFourDescription"),
      detail: t("benefitFourDetail"),
      icon: Workflow,
    },
  ];

  return (
    <section className="bg-cream px-6 py-24 md:px-12 lg:px-20 lg:py-32">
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {benefits.map((benefit, index) => (
            <motion.article
              key={benefit.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-charcoal/10 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg sm:p-9"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sand text-terracotta">
                  <benefit.icon size={21} strokeWidth={1.7} />
                </div>

                <span className="text-xs font-semibold tracking-[0.15em] text-terracotta/70">
                  {benefit.detail}
                </span>
              </div>

              <h3 className="mt-8 text-xl font-semibold text-charcoal sm:text-2xl">
                {benefit.title}
              </h3>

              <p className="mt-4 max-w-lg leading-relaxed text-charcoal/65">
                {benefit.description}
              </p>

              <div className="mt-8 h-px w-full bg-charcoal/10 transition-colors group-hover:bg-terracotta/50" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
