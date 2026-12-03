import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import SystemDevelopmentHero from "./components/SystemDevelopmentHero";
import { SystemFeaturesSection } from "./components/sections/SystemFeaturesSection";
import { SystemShowcaseSection } from "./components/sections/SystemShowcaseSection";
import { SystemProcessSection } from "./components/sections/SystemProcessSection";
import { SystemTechnologiesSection } from "./components/sections/SystemTechnologiesSection";
import SystemDevelopmentCTA from "./components/SystemDevelopmentCTA";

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

      <SystemFeaturesSection
        title={t("sectionTitle")}
        description={t("sectionDescription")}
        features={features}
      />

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
