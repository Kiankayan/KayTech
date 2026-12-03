import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import ITConsultingHero from "./components/ITConsultingHero";
import { ITConsultingFeaturesSection } from "./components/sections/ITConsultingFeaturesSection";
import { ITConsultingShowcaseSection } from "./components/sections/ITConsultingShowcaseSection";
import { ITConsultingProcessSection } from "./components/sections/ITConsultingProcessSection";
import { ITConsultingTechnologiesSection } from "./components/sections/ITConsultingTechnologiesSection";
import ITConsultingCTA from "./components/ITConsultingCTA";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const isSwedish = locale === "sv";

  return {
    title: isSwedish
      ? "IT-konsulting för företag | KAY TECH"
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

      <ITConsultingFeaturesSection
        title={t("sectionTitle")}
        description={t("sectionDescription")}
        features={features}
      />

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
