"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Search, Network, ListChecks, Workflow } from "lucide-react";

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
