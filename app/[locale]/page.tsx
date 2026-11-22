import { getTranslations } from "next-intl/server";
import Link from "next/link";

export default async function Home() {
  const t = await getTranslations("Hero");
  const nav = await getTranslations("Navigation");

  return (
    <main className="min-h-screen bg-cream text-charcoal">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          KAY<span className="text-terracotta">.</span>TECH
        </Link>

        <nav className="hidden items-center gap-10 text-sm font-medium md:flex">
          <a href="#home">{nav("home")}</a>
          <a href="#services">{nav("services")}</a>
          <a href="#about">{nav("about")}</a>
          <a href="#contact">{nav("contact")}</a>
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-charcoal px-6 py-3 text-sm font-medium text-white transition hover:bg-terracotta"
        >
          {t("button")}
        </a>
      </header>

      <section
        id="home"
        className="mx-auto flex min-h-[75vh] max-w-7xl flex-col justify-center px-6 py-24 lg:px-12"
      >
        <p className="mb-8 text-sm font-semibold uppercase tracking-[0.3em] text-terracotta">
          Digital Studio & Technology
        </p>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
          {t("title")}
          <span className="text-terracotta">.</span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-lg leading-relaxed text-charcoal/70">
            {t("description")}
          </p>

          <a
            href="#contact"
            className="w-fit rounded-full border border-charcoal/30 px-8 py-4 text-sm font-semibold transition hover:border-terracotta hover:bg-terracotta hover:text-white"
          >
            {t("button")} →
          </a>
        </div>
      </section>

      <div className="mx-6 border-t border-charcoal/15 lg:mx-12" />
    </main>
  );
}
