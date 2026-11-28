import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ITConsultingHero from "./components/ITConsultingHero";
import {
  ITConsultingShowcaseSection,
  ITConsultingProcessSection,
  ITConsultingTechnologiesSection,
} from "./components/ITConsultingSections";
import ITConsultingCTA from "./components/ITConsultingSections";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const isSwedish = locale === "sv";

  return {
    title: isSwedish
      ? "IT-konsultation för företag | KAY TECH"
      : "IT Consulting for Businesses | KAY TECH",
    description: isSwedish
      ? "KAY TECH erbjuder IT-konsultation för företag med fokus på teknikval, digital strategi och utveckling. Vi hjälper företag att hitta smarta och hållbara digitala lösningar."
      : "KAY TECH provides IT consulting for businesses, focusing on technology choices, digital strategy and development to help build smart and sustainable digital solutions.",
    alternates: {
      canonical: `/${locale}/services/it-consulting`,
      languages: {
        sv: "/sv/services/it-consulting",
        en: "/en/services/it-consulting",
      },
    },
  };
}

export default async function ITConsultingPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("ITConsulting");
  const showcase = await getTranslations("ITConsultingShowcase");
  const process = await getTranslations("ITConsultingProcess");
  const technologies = await getTranslations("ITConsultingTechnologies");
  const cta = await getTranslations("ITConsultingCTA");

  const features = [
    {
      title: t("featureOneTitle"),
      description: t("featureOneDescription"),
    },
    {
      title: t("featureTwoTitle"),
      description: t("featureTwoDescription"),
    },
    {
      title: t("featureThreeTitle"),
      description: t("featureThreeDescription"),
    },
  ];

  const processSteps = [
    {
      title: process("stepOneTitle"),
      description: process("stepOneDescription"),
    },
    {
      title: process("stepTwoTitle"),
      description: process("stepTwoDescription"),
    },
    {
      title: process("stepThreeTitle"),
      description: process("stepThreeDescription"),
    },
    {
      title: process("stepFourTitle"),
      description: process("stepFourDescription"),
    },
  ];

  const technologyItems = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma",
    "Git & GitHub",
  ];

  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <ITConsultingHero
        locale={locale}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        contactButton={t("contactButton")}
        exploreButton={t("exploreButton")}
      />

      <section
        id="consulting-services"
        className="bg-sand/50 px-6 py-24 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold md:text-4xl">
              {t("sectionTitle")}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-charcoal/70">
              {t("sectionDescription")}
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-charcoal/10 bg-cream p-8"
              >
                <span className="text-sm font-semibold text-terracotta">
                  0{index + 1}
                </span>

                <h3 className="mt-8 text-xl font-semibold">{feature.title}</h3>

                <p className="mt-4 leading-relaxed text-charcoal/70">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ITConsultingShowcaseSection
        eyebrow={showcase("eyebrow")}
        title={showcase("title")}
        description={showcase("description")}
        pointOne={showcase("pointOne")}
        pointTwo={showcase("pointTwo")}
        pointThree={showcase("pointThree")}
        demoLabel={showcase("demoLabel")}
      />

      <ITConsultingProcessSection
        eyebrow={process("eyebrow")}
        title={process("title")}
        description={process("description")}
        steps={processSteps}
      />

      <ITConsultingTechnologiesSection
        eyebrow={technologies("eyebrow")}
        title={technologies("title")}
        description={technologies("description")}
        technologies={technologyItems}
      />

      <ITConsultingCTA
        locale={locale}
        eyebrow={cta("eyebrow")}
        title={cta("title")}
        description={cta("description")}
        buttonText={cta("buttonText")}
      />
    </main>
  );
}
