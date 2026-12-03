import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import WebDevelopmentHero from "./components/WebDevelopmentHero";
import { WebFeaturesSection } from "./components/sections/WebFeaturesSection";
import { WebShowcaseSection } from "./components/sections/WebShowcaseSection";
import { WebProcessSection } from "./components/sections/WebProcessSection";
import { WebTechnologiesSection } from "./components/sections/WebTechnologiesSection";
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

      <WebFeaturesSection
        title={t("sectionTitle")}
        description={t("sectionDescription")}
        features={features}
      />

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
