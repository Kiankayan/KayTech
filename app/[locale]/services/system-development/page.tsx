import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import SystemDevelopmentHero from "./components/SystemDevelopmentHero";
import {
  SystemShowcaseSection,
  SystemProcessSection,
  SystemTechnologiesSection,
} from "./components/SystemDevelopmentSections";
import SystemDevelopmentCTA from "./components/SystemDevelopmentSections";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const isSwedish = locale === "sv";

  return {
    title: isSwedish
      ? "Systemutveckling för företag | KAY TECH"
      : "Custom Software Development | KAY TECH",
    description: isSwedish
      ? "KAY TECH utvecklar skräddarsydda digitala system och applikationer för företag. Vi skapar moderna lösningar som effektiviserar arbetsflöden och stödjer verksamhetens behov."
      : "KAY TECH develops custom digital systems and applications for businesses, creating modern solutions that streamline workflows and support business needs.",
    alternates: {
      canonical: `/${locale}/services/system-development`,
      languages: {
        sv: "/sv/services/system-development",
        en: "/en/services/system-development",
      },
    },
  };
}

export default async function SystemDevelopmentPage({ params }: Props) {
  const { locale } = await params;

  const t = await getTranslations("SystemDevelopment");
  const showcase = await getTranslations("SystemShowcase");
  const process = await getTranslations("SystemProcess");
  const technologies = await getTranslations("SystemTechnologies");
  const cta = await getTranslations("SystemDevelopmentCTA");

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
    "TypeScript",
    "Node.js",
    "Express",
    "React",
    "Next.js",
    "PostgreSQL",
    "Prisma",
    "REST APIs",
  ];

  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <SystemDevelopmentHero
        locale={locale}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        contactButton={t("contactButton")}
        exploreButton={t("exploreButton")}
      />

      <section
        id="system-features"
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

      <SystemShowcaseSection
        eyebrow={showcase("eyebrow")}
        title={showcase("title")}
        description={showcase("description")}
        pointOne={showcase("pointOne")}
        pointTwo={showcase("pointTwo")}
        pointThree={showcase("pointThree")}
        demoLabel={showcase("demoLabel")}
      />

      <SystemProcessSection
        eyebrow={process("eyebrow")}
        title={process("title")}
        description={process("description")}
        steps={processSteps}
      />

      <SystemTechnologiesSection
        eyebrow={technologies("eyebrow")}
        title={technologies("title")}
        description={technologies("description")}
        technologies={technologyItems}
      />

      <SystemDevelopmentCTA
        locale={locale}
        eyebrow={cta("eyebrow")}
        title={cta("title")}
        description={cta("description")}
        buttonText={cta("buttonText")}
      />
    </main>
  );
}
