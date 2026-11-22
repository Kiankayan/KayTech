import { getLocale, getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("Hero");
  const nav = await getTranslations("Navigation");
  const locale = await getLocale();
  const alternateLocale = locale === "sv" ? "en" : "sv";

  return (
    <main
      id="home"
      className="min-h-screen overflow-hidden bg-cream text-charcoal"
    >
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
        <a href={`/${locale}`} className="text-2xl font-bold tracking-tight">
          KAY<span className="text-terracotta">.</span>TECH
        </a>

        <nav className="hidden items-center gap-10 text-sm font-medium md:flex">
          <a href="#home" className="transition-colors hover:text-terracotta">
            {nav("home")}
          </a>
          <a
            href="#services"
            className="transition-colors hover:text-terracotta"
          >
            {nav("services")}
          </a>
          <a href="#about" className="transition-colors hover:text-terracotta">
            {nav("about")}
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-terracotta"
          >
            {nav("contact")}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 rounded-full bg-white/70 p-1 shadow-sm">
            <a
              href="/sv"
              aria-current={locale === "sv" ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                locale === "sv"
                  ? "bg-charcoal text-white"
                  : "text-charcoal/60 hover:text-terracotta"
              }`}
            >
              SV
            </a>

            <a
              href="/en"
              aria-current={locale === "en" ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                locale === "en"
                  ? "bg-charcoal text-white"
                  : "text-charcoal/60 hover:text-terracotta"
              }`}
            >
              EN
            </a>
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-charcoal px-6 py-3 text-sm font-medium text-white transition hover:bg-terracotta sm:inline-flex"
          >
            {t("button")} →
          </a>
        </div>
      </header>

      <section className="mx-auto grid min-h-[75vh] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-12 lg:py-24">
        <div className="relative z-10">
          <p className="mb-8 text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
            Digital Studio & Technology
          </p>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            {t("title")}
            <span className="text-terracotta">.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/70">
            {t("description")}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-terracotta px-8 py-4 text-sm font-semibold text-white transition hover:bg-charcoal"
            >
              {t("button")} →
            </a>

            <a
              href="#services"
              className="rounded-full border border-charcoal/30 px-8 py-4 text-sm font-semibold transition hover:border-terracotta hover:text-terracotta"
            >
              {nav("services")}
            </a>
          </div>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-lg lg:aspect-[5/6]">
          <div className="absolute inset-0 rotate-6 rounded-[45%_45%_35%_35%] bg-peach" />

          <div className="absolute inset-4 overflow-hidden rounded-[45%_45%_35%_35%] bg-gradient-to-br from-[#f7c9b3] via-[#df9879] to-[#a94f38]">
            <div className="absolute -right-12 top-12 h-64 w-64 rounded-full bg-[#f9ddc9]/50 blur-2xl" />
            <div className="absolute -bottom-16 -left-12 h-72 w-72 rounded-full bg-[#8f4433]/50 blur-2xl" />

            <div className="absolute inset-0 flex flex-col justify-between p-8 text-white">
              <span className="text-xs font-semibold uppercase tracking-[0.3em]">
                KAY TECH
              </span>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-white/80">
                  Creativity meets technology
                </p>

                <p className="mt-3 text-4xl font-semibold leading-tight tracking-tight">
                  Imagine.
                  <br />
                  Create.
                  <br />
                  Innovate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
