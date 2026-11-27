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
  return (
    <section id="approach" className="bg-cream px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
            {eyebrow}
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
            {description}
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-charcoal/10 bg-sand p-8"
            >
              <span className="text-sm font-semibold tracking-widest text-terracotta">
                {step.number}
              </span>

              <h3 className="mt-8 text-2xl font-semibold">{step.title}</h3>

              <p className="mt-4 leading-relaxed text-charcoal/70">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
