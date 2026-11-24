import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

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

export default async function ITConsultingPage() {
  const t = await getTranslations("ITConsulting");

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

  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <section className="px-6 py-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-5xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-terracotta">
            {t("eyebrow")}
          </p>

          <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            {t("title")}
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-charcoal/70">
            {t("description")}
          </p>

          <Link
            href="/contact"
            className="mt-10 inline-flex rounded-full bg-charcoal px-8 py-4 text-sm font-medium text-cream transition hover:bg-terracotta"
          >
            {t("contactButton")}
          </Link>
        </div>
      </section>

      <section className="bg-sand/50 px-6 py-24 md:px-12 lg:px-20">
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
    </main>
  );
}
