import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import AboutSection from "@/components/AboutSection";
import ApproachSection from "@/components/ApproachSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import TestimonialsSection from "@/components/TestimonialsSection";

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
  const nav = await getTranslations("Navigation");
  const s = await getTranslations("Services");
  const a = await getTranslations("About");
  const approach = await getTranslations("Approach");
  const expertise = await getTranslations("Expertise");
  const testimonials = await getTranslations("Testimonials");
  const c = await getTranslations("Contact");
  const f = await getTranslations("Footer");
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
        "The team understood our vision and turned it into a modern digital experience.",
      name: "Alex Morgan",
      role: "Business Owner",
      image: "/images/testimonial-1.jpg",
    },
    {
      quote:
        "A smooth development process with a strong focus on quality and usability.",
      name: "Jamie Taylor",
      role: "Project Manager",
      image: "/images/testimonial-2.jpg",
    },
    {
      quote:
        "Their technical approach helped us turn a complex idea into a clear solution.",
      name: "Jordan Lee",
      role: "Founder",
      image: "/images/testimonial-3.jpg",
    },
  ];

  return (
    <main className="bg-cream text-charcoal">
      <section
        id="home"
        className="relative flex min-h-screen flex-col overflow-hidden bg-charcoal text-white"
      >
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            src="/videos/kaytech-hero.mp4"
            poster="/images/kaytech-hero-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-charcoal/65" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-20 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-8 text-sm font-semibold uppercase tracking-[0.3em] text-coral">
              Digital Studio & Technology
            </p>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
              {t("title")}
              <span className="text-coral">.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              {t("description")}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-charcoal"
              >
                {t("button")} →
              </a>

              <a
                href="#services"
                className="rounded-full border border-white/40 px-8 py-4 text-sm font-semibold text-white transition hover:border-coral hover:bg-white/10"
              >
                {nav("services")}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="scroll-mt-24 md:scroll-mt-0 bg-cream px-6 py-24 lg:px-12 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
              {s("eyebrow")}
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {s("title")}
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-charcoal/65">
              {s("description")}
            </p>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.number}
                href={service.href}
                className="group flex min-h-72 flex-col rounded-3xl border border-charcoal/10 bg-white/70 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-terracotta/40 hover:shadow-xl"
              >
                <span className="text-sm font-semibold tracking-widest text-terracotta">
                  {service.number}
                </span>

                <h3 className="mt-12 text-2xl font-semibold tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-4 leading-relaxed text-charcoal/65">
                  {service.description}
                </p>

                <div className="mt-auto flex justify-end pt-8">
                  <span className="text-2xl text-terracotta transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
      <section
        id="contact"
        className="scroll-mt-24 md:scroll-mt-0 relative overflow-hidden bg-charcoal px-6 py-24 text-white lg:px-12 lg:py-32"
      >
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-terracotta/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-coral">
              {c("eyebrow")}
            </p>

            <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-7xl">
              {c("title")}
              <span className="text-coral">.</span>
            </h2>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">
              {c("description")}
            </p>

            <Link
              href={`/${locale}/contact`}
              className="mt-10 inline-flex items-center gap-4 rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:translate-x-2 hover:bg-white hover:text-charcoal"
            >
              {c("button")}
              <span className="text-xl">→</span>
            </Link>

            <p className="mt-8 text-sm text-white/50">{c("emailLabel")}</p>

            <p className="mt-2 text-sm text-white/70">{c("availability")}</p>
          </div>
        </div>
      </section>

      <footer className="bg-charcoal px-6 pb-8 pt-16 text-white lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-4">
            <div className="max-w-sm">
              <Link
                href={`/${locale}`}
                className="text-2xl font-bold tracking-tight"
              >
                KAY<span className="text-coral">.</span>TECH
              </Link>

              <p className="mt-3 text-sm font-medium text-coral">
                {f("tagline")}
              </p>

              <p className="mt-5 leading-relaxed text-white/60">
                {f("description")}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white/90">
                {f("navigation")}
              </h3>

              <nav className="mt-6 flex flex-col items-start gap-4 text-sm">
                <a
                  href="#home"
                  className="relative inline-block text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
                >
                  {nav("home")}
                </a>

                <a
                  href="#services"
                  className="relative inline-block text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
                >
                  {nav("services")}
                </a>

                <a
                  href="#about"
                  className="relative inline-block text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
                >
                  {nav("about")}
                </a>
              </nav>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white/90">
                {f("contact")}
              </h3>

              <a
                href="#contact"
                className="relative mt-6 inline-block text-sm text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
              >
                {nav("contact")} →
              </a>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white/90">
                SOCIAL MEDIA
              </h3>

              <div className="mt-6 flex items-center gap-5">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-white/60 transition-all duration-300 hover:-translate-y-1 hover:text-coral"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-6 w-6"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                  </svg>
                </a>

                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-white/60 transition-all duration-300 hover:-translate-y-1 hover:text-coral"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6"
                  >
                    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8h3.4Z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-white/60 transition-all duration-300 hover:-translate-y-1 hover:text-coral"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6"
                  >
                    <path d="M5.2 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.5 9h3.4v11.5H3.5V9Zm5.5 0h3.3v1.6h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.2v6.5h-3.4v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v5.9H9V9Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-white/40">
              © 2026 KAY TECH. {f("rights")}
            </p>

            <div className="flex items-center gap-4 text-xs font-semibold">
              <a
                href="/sv"
                className={`transition-colors hover:text-coral ${
                  locale === "sv" ? "text-coral" : "text-white/50"
                }`}
              >
                SV
              </a>

              <span className="text-white/20">|</span>

              <a
                href="/en"
                className={`transition-colors hover:text-coral ${
                  locale === "en" ? "text-coral" : "text-white/50"
                }`}
              >
                EN
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
