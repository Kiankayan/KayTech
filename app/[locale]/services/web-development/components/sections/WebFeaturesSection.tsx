"use client";

import { motion } from "motion/react";
import { LuPalette, LuMonitorSmartphone, LuCpu } from "react-icons/lu";

type FeaturesProps = {
  title: string;
  description: string;
  features: {
    title: string;
    description: string;
  }[];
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
