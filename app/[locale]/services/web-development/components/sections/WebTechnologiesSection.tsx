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
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

type SectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

type TechnologiesProps = SectionProps & {
  technologies: string[];
};

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 },
};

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
