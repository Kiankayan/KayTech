import { getLocale, getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("Hero");
  const nav = await getTranslations("Navigation");
  const locale = await getLocale();

  return (
    <main
      id="home"
      className="relative min-h-screen overflow-hidden bg-charcoal text-white"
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

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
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

      <section className="relative z-10 mx-auto flex min-h-[calc(100svh-88px)] max-w-7xl items-center px-6 py-20 lg:px-12">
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
      </section>
    </main>
  );
}
