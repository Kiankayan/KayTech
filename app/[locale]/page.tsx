import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import AboutSection from "@/components/AboutSection";
import ApproachSection from "@/components/ApproachSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServicesSection from "@/components/ServicesSection";
import HomeHero from "@/components/home/HomeHero";
import HomeContactSection from "@/components/home/HomeContactSection";
import StatisticsSection from "@/components/StatisticsSection";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const isSwedish = locale === "sv";

  return {
    title: isSwedish
      ? "Webbutveckling och digitala lösningar för företag | KAY TECH"
      : "Web Development & Digital Solutions for Businesses | KAY TECH",
    description: isSwedish
      ? "KAY TECH är en digital studio i Stockholm som skapar moderna webbplatser, skräddarsydda system och digitala lösningar för företag."
      : "KAY TECH is a digital studio in Stockholm creating modern websites, custom systems and digital solutions for businesses.",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        sv: "/sv",
        en: "/en",
      },
    },
  };
}

export default async function Home() {
  const t = await getTranslations("Hero");
  const stats = await getTranslations("Statistics");
  const nav = await getTranslations("Navigation");
  const s = await getTranslations("Services");
  const a = await getTranslations("About");
  const approach = await getTranslations("Approach");
  const expertise = await getTranslations("Expertise");
  const testimonials = await getTranslations("Testimonials");
  const c = await getTranslations("Contact");
  const locale = await getLocale();

  const services = [
    {
      number: "01",
      title: s("webTitle"),
      description: s("webDescription"),
      href: `/${locale}/services/web-development`,
    },
    {
      number: "02",
      title: s("systemTitle"),
      description: s("systemDescription"),
      href: `/${locale}/services/system-development`,
    },
    {
      number: "03",
      title: s("consultingTitle"),
      description: s("consultingDescription"),
      href: `/${locale}/services/it-consulting`,
    },
  ];

  const values = [
    {
      number: "01",
      title: a("innovationTitle"),
      description: a("innovationDescription"),
    },
    {
      number: "02",
      title: a("technologyTitle"),
      description: a("technologyDescription"),
    },
    {
      number: "03",
      title: a("partnershipTitle"),
      description: a("partnershipDescription"),
    },
  ];

  const approachSteps = [
    {
      number: "01",
      title: approach("discoverTitle"),
      description: approach("discoverDescription"),
    },
    {
      number: "02",
      title: approach("designTitle"),
      description: approach("designDescription"),
    },
    {
      number: "03",
      title: approach("developTitle"),
      description: approach("developDescription"),
    },
  ];

  const expertiseItems = [
    {
      number: "01",
      title: expertise("frontendTitle"),
      description: expertise("frontendDescription"),
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      number: "02",
      title: expertise("backendTitle"),
      description: expertise("backendDescription"),
      technologies: ["Node.js", "Express", "REST APIs", "Prisma", "PostgreSQL"],
    },
    {
      number: "03",
      title: expertise("toolsTitle"),
      description: expertise("toolsDescription"),
      technologies: ["Git", "GitHub", "Deployment", "API Integration"],
    },
  ];

  const testimonialItems = [
    {
      quote:
        locale === "sv"
          ? "Teamet förstod vår vision och förvandlade den till en modern digital upplevelse."
          : "The team understood our vision and turned it into a modern digital experience.",
      name: "Alex Morgan",
      role: locale === "sv" ? "Företagare" : "Business Owner",
      image: "/images/testimonial-1.jpg",
    },
    {
      quote:
        locale === "sv"
          ? "En smidig utvecklingsprocess med stort fokus på kvalitet och användarvänlighet."
          : "A smooth development process with a strong focus on quality and usability.",
      name: "Jamie Taylor",
      role: locale === "sv" ? "Projektledare" : "Project Manager",
      image: "/images/testimonial-2.jpg",
    },
    {
      quote:
        locale === "sv"
          ? "Deras tekniska arbetssätt hjälpte oss att omvandla en komplex idé till en tydlig lösning."
          : "Their technical approach helped us turn a complex idea into a clear solution.",
      name: "Jordan Lee",
      role: locale === "sv" ? "Grundare" : "Founder",
      image: "/images/testimonial-3.jpg",
    },
  ];

  return (
    <main className="bg-cream text-charcoal">
      <HomeHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        description={t("description")}
        buttonText={t("button")}
        servicesText={nav("services")}
      />

      <StatisticsSection
        eyebrow={stats("eyebrow")}
        title={stats("title")}
        description={stats("description")}
        languages={stats("languages")}
        serviceAreas={stats("serviceAreas")}
        responsive={stats("responsive")}
        availability={stats("availability")}
        demoLabel={stats("demoLabel")}
      />

      <ServicesSection
        eyebrow={s("eyebrow")}
        title={s("title")}
        description={s("description")}
        services={services}
      />

      <AboutSection
        eyebrow={a("eyebrow")}
        title={a("title")}
        description={a("description")}
        values={values}
      />

      <ApproachSection
        eyebrow={approach("eyebrow")}
        title={approach("title")}
        description={approach("description")}
        steps={approachSteps}
      />

      <ExpertiseSection
        eyebrow={expertise("eyebrow")}
        title={expertise("title")}
        description={expertise("description")}
        items={expertiseItems}
      />

      <TestimonialsSection
        eyebrow={testimonials("eyebrow")}
        title={testimonials("title")}
        description={testimonials("description")}
        demoLabel={testimonials("demoLabel")}
        testimonials={testimonialItems}
      />

      <HomeContactSection
        locale={locale}
        eyebrow={c("eyebrow")}
        title={c("title")}
        description={c("description")}
        buttonText={c("button")}
        emailLabel={c("emailLabel")}
        availability={c("availability")}
      />
    </main>
  );
}
