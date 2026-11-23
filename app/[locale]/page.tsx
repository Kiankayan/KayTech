import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("Hero");
  const nav = await getTranslations("Navigation");
  const s = await getTranslations("Services");
  const a = await getTranslations("About");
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
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="absolute inset-0 bg-charcoal/65" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/45 to-transparent" />
        </div>

        <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
          <a href={`/${locale}`} className="text-2xl font-bold tracking-tight">
            KAY<span className="text-coral">.</span>TECH
          </a>

          <nav className="hidden items-center gap-10 text-sm font-medium md:flex">
            <a href="#home" className="transition-colors hover:text-coral">
              {nav("home")}
            </a>
            <a href="#services" className="transition-colors hover:text-coral">
              {nav("services")}
            </a>
            <a href="#about" className="transition-colors hover:text-coral">
              {nav("about")}
            </a>
            <a href="#contact" className="transition-colors hover:text-coral">
              {nav("contact")}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur-md">
              <a
                href="/sv"
                aria-current={locale === "sv" ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  locale === "sv"
                    ? "bg-white text-charcoal"
                    : "text-white/70 hover:text-white"
                }`}
              >
                SV
              </a>

              <a
                href="/en"
                aria-current={locale === "en" ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  locale === "en"
                    ? "bg-white text-charcoal"
                    : "text-white/70 hover:text-white"
                }`}
              >
                EN
              </a>
            </div>

            <a
              href="#contact"
              className="hidden rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-charcoal sm:inline-flex"
            >
              {t("button")} →
            </a>
          </div>
        </header>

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

      <section id="services" className="bg-cream px-6 py-24 lg:px-12 lg:py-32">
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

      <section id="about" className="bg-sand px-6 py-24 lg:px-12 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
              {a("eyebrow")}
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {a("title")}
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/70">
              {a("description")}
            </p>
          </div>

          <div className="grid gap-4">
            {values.map((value) => (
              <article
                key={value.number}
                className="rounded-2xl border border-charcoal/10 bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start gap-5">
                  <span className="text-sm font-semibold tracking-widest text-terracotta">
                    {value.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold">{value.title}</h3>
                    <p className="mt-2 leading-relaxed text-charcoal/65">
                      {value.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="relative overflow-hidden bg-charcoal px-6 py-24 text-white lg:px-12 lg:py-32"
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

            <a
              href="mailto:contact@kaytech.se"
              className="mt-10 inline-flex items-center gap-4 rounded-full bg-coral px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-charcoal"
            >
              {c("button")}
              <span className="text-xl">→</span>
            </a>

            <p className="mt-8 text-sm text-white/50">{c("emailLabel")}</p>

            <p className="mt-2 text-sm text-white/70">{c("availability")}</p>
          </div>
        </div>
      </section>

      <footer className="bg-charcoal px-6 pb-8 pt-16 text-white lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-3">
            <div className="max-w-sm">
              <a
                href={`/${locale}`}
                className="text-2xl font-bold tracking-tight"
              >
                KAY<span className="text-coral">.</span>TECH
              </a>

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

              <nav className="mt-6 flex flex-col items-start gap-4 text-sm text-white/60">
                <a href="#home" className="transition-colors hover:text-coral">
                  {nav("home")}
                </a>
                <a
                  href="#services"
                  className="transition-colors hover:text-coral"
                >
                  {nav("services")}
                </a>
                <a href="#about" className="transition-colors hover:text-coral">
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
                className="mt-6 inline-block text-sm text-white/60 transition-colors hover:text-coral"
              >
                {nav("contact")} →
              </a>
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
