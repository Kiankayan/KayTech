import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import WebDevelopmentHero from "./components/WebDevelopmentHero";
import {
  WebShowcaseSection,
  WebProcessSection,
  WebTechnologiesSection,
} from "./components/WebDevelopmentSections";
import WebDevelopmentCTA from "./components/WebDevelopmentCTA";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const isSwedish = locale === "sv";

  return {
    title: isSwedish
      ? "Webbutveckling för företag | KAY TECH"
      : "Web Development for Businesses | KAY TECH",
    description: isSwedish
      ? "KAY TECH utvecklar moderna, responsiva och användarvänliga webbplatser för företag. Vi skapar digitala lösningar med fokus på design, prestanda och användarupplevelse."
      : "KAY TECH builds modern, responsive and user-friendly websites for businesses, with a focus on design, performance and user experience.",
    alternates: {
      canonical: `/${locale}/services/web-development`,
      languages: {
        sv: "/sv/services/web-development",
        en: "/en/services/web-development",
      },
    },
  };
}

export default async function WebDevelopmentPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("WebDevelopment");
  const showcase = await getTranslations("WebShowcase");
  const process = await getTranslations("WebProcess");
  const technologies = await getTranslations("WebTechnologies");
  const cta = await getTranslations("WebDevelopmentCTA");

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
    "Tailwind CSS",
    "Node.js",
    "Express",
    "PostgreSQL",
    "Prisma",
  ];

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

  const benefits = [t("benefitOne"), t("benefitTwo"), t("benefitThree")];

  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <WebDevelopmentHero
        locale={locale}
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        contactButton={t("contactButton")}
        exploreButton={t("exploreButton")}
        benefits={benefits}
        responsiveTitle={t("responsiveTitle")}
        responsiveDescription={t("responsiveDescription")}
      />

      <section
        id="web-features"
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
      <WebShowcaseSection
        eyebrow={showcase("eyebrow")}
        title={showcase("title")}
        description={showcase("description")}
        pointOne={showcase("pointOne")}
        pointTwo={showcase("pointTwo")}
        pointThree={showcase("pointThree")}
      />

      <WebProcessSection
        eyebrow={process("eyebrow")}
        title={process("title")}
        description={process("description")}
        steps={processSteps}
      />

      <WebTechnologiesSection
        eyebrow={technologies("eyebrow")}
        title={technologies("title")}
        description={technologies("description")}
        technologies={technologyItems}
      />

      <WebDevelopmentCTA
        locale={locale}
        eyebrow={cta("eyebrow")}
        title={cta("title")}
        description={cta("description")}
        buttonText={cta("buttonText")}
      />
    </main>
  );
}
