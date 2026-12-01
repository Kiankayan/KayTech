"use client";

import { motion, useReducedMotion } from "motion/react";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";

type ApproachStep = {
  number: string;
  title: string;
  description: string;
};

type ApproachSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  steps: ApproachStep[];
};

export default function ApproachSection({
  eyebrow,
  title,
  description,
  steps,
}: ApproachSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const graphPoints = [
    { x: 65, y: 240 },
    { x: 270, y: 155 },
    { x: 470, y: 55 },
  ];

  return (
    <section id="approach" className="bg-cream px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-center">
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
            className="relative isolate"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="absolute -right-6 -top-6 -z-10 h-40 w-40 rounded-3xl bg-coral/30" />

            <div className="relative z-10 overflow-hidden rounded-3xl border border-charcoal/10 bg-sand p-6 sm:p-8">
              <div className="mt-6">
                <svg
                  viewBox="0 0 540 310"
                  className="h-auto w-full overflow-visible"
                  role="img"
                  aria-label="En stigande graf som visar de tre stegen i arbetsprocessen"
                >
                  <defs>
                    <linearGradient
                      id="approach-area-gradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#C8795D"
                        stopOpacity="0.28"
                      />
                      <stop offset="100%" stopColor="#C8795D" stopOpacity="0" />
                    </linearGradient>

                    <marker
                      id="approach-arrow"
                      markerWidth="12"
                      markerHeight="12"
                      refX="9"
                      refY="6"
                      orient="auto"
                      markerUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 1 1 L 10 6 L 1 11"
                        fill="none"
                        stroke="#C8795D"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </marker>
                  </defs>

                  {[70, 130, 190, 250].map((y) => (
                    <line
                      key={y}
                      x1="25"
                      y1={y}
                      x2="510"
                      y2={y}
                      stroke="#343434"
                      strokeOpacity="0.08"
                      strokeDasharray="4 7"
                    />
                  ))}

                  <motion.path
                    d="M 45 250 C 145 250, 170 190, 270 155 C 355 125, 390 95, 485 45 L 485 260 L 45 260 Z"
                    fill="url(#approach-area-gradient)"
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.3 }}
                  />

                  <motion.path
                    d="M 45 250 C 145 250, 170 190, 270 155 C 355 125, 390 95, 485 45"
                    fill="none"
                    stroke="#C8795D"
                    strokeWidth="4"
                    strokeLinecap="round"
                    markerEnd="url(#approach-arrow)"
                    initial={shouldReduceMotion ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 2,
                      ease: "easeInOut",
                      delay: 0.2,
                    }}
                  />

                  {steps.slice(0, 3).map((step, index) => {
                    const point = graphPoints[index];

                    return (
                      <g key={step.number}>
                        <motion.circle
                          cx={point.x}
                          cy={point.y}
                          r="17"
                          fill="#F4E9DE"
                          stroke="#C8795D"
                          strokeWidth="2"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { scale: 0, opacity: 0 }
                          }
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.5,
                            delay: shouldReduceMotion ? 0 : 0.8 + index * 0.45,
                          }}
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "center",
                          }}
                        />

                        <motion.text
                          x={point.x}
                          y={point.y + 4}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="600"
                          fill="#A85F47"
                          initial={shouldReduceMotion ? false : { opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.4,
                            delay: shouldReduceMotion ? 0 : 1 + index * 0.45,
                          }}
                        >
                          {step.number}
                        </motion.text>

                        <motion.text
                          x={point.x}
                          y={point.y + (index === 2 ? 38 : 43)}
                          textAnchor={
                            index === 0
                              ? "start"
                              : index === 2
                                ? "end"
                                : "middle"
                          }
                          fontSize="13"
                          fontWeight="600"
                          fill="#343434"
                          initial={
                            shouldReduceMotion ? false : { opacity: 0, y: 8 }
                          }
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            duration: 0.5,
                            delay: shouldReduceMotion ? 0 : 1.1 + index * 0.4,
                          }}
                        >
                          {step.title}
                        </motion.text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.article
              key={step.number}
              className="rounded-2xl border border-charcoal/10 bg-sand p-8"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={
                shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
              }
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1.2,
                delay: shouldReduceMotion ? 0 : index * 0.4,
                ease: "easeOut",
              }}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#C8795D] bg-[#F4E9DE] text-sm font-semibold text-[#A85F47]">
                {step.number}
              </span>

              <h3 className="mt-8 text-2xl font-semibold">{step.title}</h3>

              <p className="mt-4 leading-relaxed text-charcoal/70">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
