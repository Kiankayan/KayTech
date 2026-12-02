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
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { TbApi } from "react-icons/tb";
import {
  LuSettings,
  LuCode,
  LuNetwork,
  LuLayoutDashboard,
  LuWorkflow,
  LuTrendingUp,
} from "react-icons/lu";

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

export function SystemFeaturesSection({
  title,
  description,
  features,
}: FeaturesProps) {
  return (
    <section
      id="system-features"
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
            const icons = [LuSettings, LuCode, LuNetwork];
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

export function SystemShowcaseSection({
  eyebrow,
  title,
  description,
  pointOne,
  pointTwo,
  pointThree,
  demoLabel,
}: ShowcaseProps) {
  const points = [pointOne, pointTwo, pointThree];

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
              const icons = [LuLayoutDashboard, LuWorkflow, LuTrendingUp];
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
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-coral/15 text-terracotta">
                    <PointIcon size={18} />
                  </span>
                  <span className="font-medium">{point}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-charcoal/10 px-4 py-3 sm:px-5 sm:py-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-coral" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e6c5a8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#c9d8c5]" />
              </div>
              <span className="text-xs font-medium text-charcoal/40">
                {demoLabel}
              </span>
            </div>

            <div className="grid min-h-[220px] grid-cols-[68px_1fr] sm:min-h-[340px] sm:grid-cols-[115px_1fr]">
              <div className="space-y-3 bg-charcoal p-2.5 sm:space-y-5 sm:p-5">
                <div className="h-7 w-7 rounded-lg bg-coral" />
                <div className="h-2 w-full rounded-full bg-white/70" />
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
                <div className="h-2 w-full rounded-full bg-white/25" />
                <div className="h-2 w-3/4 rounded-full bg-white/25" />
                <div className="mt-5 h-2 w-full rounded-full bg-white/25 sm:mt-8" />
                <div className="h-2 w-4/5 rounded-full bg-white/25" />
              </div>

              <div className="min-w-0 bg-[#FAF8F5] p-2 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="h-3 w-24 rounded-full bg-charcoal/80 sm:w-32" />
                    <div className="mt-1.5 h-2 w-16 rounded-full bg-charcoal/15 sm:mt-2" />
                  </div>
                  <div className="h-7 w-7 rounded-full bg-coral/20 sm:h-8 sm:w-8" />
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-7 sm:grid-cols-3 sm:gap-3">
                  {[
                    { label: "Projects", value: "24" },
                    { label: "Tasks", value: "86" },
                    { label: "Progress", value: "78%" },
                  ].map((stat, index) => (
                    <div
                      key={stat.label}
                      className={`rounded-xl border border-charcoal/5 bg-white p-2 sm:p-3 ${
                        index === 2 ? "col-span-2 sm:col-span-1" : ""
                      }`}
                    >
                      <p className="text-[10px] text-charcoal/45">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-lg font-semibold text-charcoal sm:mt-2 sm:text-xl">
                        {stat.value}
                      </p>
                      <div className="mt-1 h-1 rounded-full bg-sand sm:mt-2 sm:h-1.5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${45 + index * 20}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 1,
                            delay: 0.3 + index * 0.15,
                          }}
                          className="h-full rounded-full bg-coral"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-3 rounded-xl border border-charcoal/5 bg-white p-2 sm:mt-5 sm:p-4">
                  <div className="flex items-center justify-between">
                    <div className="h-2 w-24 rounded-full bg-charcoal/60" />
                    <div className="h-2 w-10 rounded-full bg-coral/40" />
                  </div>
                  <div className="mt-3 flex h-10 items-end gap-1.5 sm:mt-5 sm:h-24 sm:gap-2">
                    {[38, 58, 45, 75, 55, 88, 68, 96, 72, 84].map(
                      (height, index) => (
                        <motion.div
                          key={index}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${height}%` }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.7,
                            delay: index * 0.06,
                          }}
                          className="flex-1 rounded-t-sm bg-coral/70"
                        />
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-2 flex gap-3 sm:mt-4">
                  <div className="h-2 flex-1 rounded-full bg-charcoal/10" />
                  <div className="h-2 w-1/4 rounded-full bg-charcoal/10" />
                </div>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 -left-3 rounded-xl border border-charcoal/10 bg-white px-4 py-3 shadow-xl sm:-bottom-6 sm:-left-8 sm:px-5 sm:py-4"
          >
            <p className="text-xs font-semibold text-charcoal/45">
              SYSTEM STATUS
            </p>
            <div className="mt-1.5 flex items-center gap-2 sm:mt-2">
              <span className="h-2 w-2 rounded-full bg-[#78a77b]" />
              <span className="text-sm font-semibold">All systems running</span>
            </div>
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

  return (
    <motion.article
      className="relative z-10 grid grid-cols-[56px_minmax(0,1fr)] items-start gap-x-5 md:block"
      whileHover={reducedMotion ? undefined : { y: -8 }}
    >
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
        className="pt-1 md:pt-0"
      >
        <h3 className="text-xl font-semibold md:mt-8">{step.title}</h3>

        <p className="mt-2 leading-relaxed text-charcoal/70 md:mt-4">
          {step.description}
        </p>
      </motion.div>
    </motion.article>
  );
}

export function SystemProcessSection({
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
          <div className="absolute left-[27px] top-7 z-0 h-[calc(100%-56px)] w-px bg-charcoal/15 md:hidden" />

          <motion.div
            className="absolute left-[27px] top-7 z-0 h-[calc(100%-56px)] w-px origin-top bg-coral md:hidden"
            style={{
              scaleY: reducedMotion ? 1 : progress,
            }}
          />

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
    javascript: {
      icon: SiJavascript,
      accent: "bg-[#fff2c2]",
      color: "#9b7410",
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
    api: {
      icon: TbApi,
      accent: "bg-coral/15",
      color: "#b96854",
    },
    "rest api": {
      icon: TbApi,
      accent: "bg-coral/15",
      color: "#b96854",
    },
    "rest apis": {
      icon: TbApi,
      accent: "bg-coral/15",
      color: "#b96854",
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

export function SystemTechnologiesSection({
  eyebrow,
  title,
  description,
  technologies,
}: TechnologiesProps) {
  const t = useTranslations("SystemTechnologies");
  const reducedMotion = useReducedMotion();

  const allTechnologies = [
    ...new Set([...technologies, "JavaScript", "Tailwind CSS"]),
  ];

  const groups = [
    {
      title: t("frontendTitle"),
      description: t("frontendDescription"),
      items: allTechnologies.filter((technology) =>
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
          {groups.map((group) => (
            <motion.div
              key={group.title}
              initial={reducedMotion ? false : { opacity: 0, y: 30 }}
              whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-7">
                <h3 className="text-2xl font-semibold tracking-tight">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                  {group.description}
                </p>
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
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12 ${info.accent}`}
                      >
                        <info.icon
                          className="h-6 w-6"
                          style={{ color: info.color }}
                        />
                      </span>
                      <span
                        className={`min-w-0 text-xs font-semibold leading-snug sm:text-lg ${
                          technology.toLowerCase() === "postgresql"
                            ? "whitespace-nowrap"
                            : "whitespace-normal break-words"
                        }`}
                      >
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
