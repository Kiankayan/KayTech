import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";

export default async function Footer() {
  const locale = await getLocale();
  const nav = await getTranslations("Navigation");
  const f = await getTranslations("Footer");

  return (
    <footer className="bg-charcoal px-6 pb-8 pt-16 text-white lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-4">
          <div className="max-w-sm">
            <AnimatedSectionHeading>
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
            </AnimatedSectionHeading>
          </div>

          <div>
            <AnimatedSectionHeading>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white/90">
                {f("navigation")}
              </h3>

              <nav className="mt-6 flex flex-col items-start gap-4 text-sm">
                <Link
                  href={`/${locale}`}
                  className="relative inline-block text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
                >
                  {nav("home")}
                </Link>

                <Link
                  href={`/${locale}#services`}
                  className="relative inline-block text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
                >
                  {nav("services")}
                </Link>

                <Link
                  href={`/${locale}#about`}
                  className="relative inline-block text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
                >
                  {nav("about")}
                </Link>
              </nav>
            </AnimatedSectionHeading>
          </div>

          <div>
            <AnimatedSectionHeading>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-white/90">
                {f("contact")}
              </h3>

              <Link
                href={`/${locale}/contact`}
                className="relative mt-6 inline-block text-sm text-white/60 transition-colors duration-300 hover:text-coral after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-coral after:transition-transform after:duration-300 after:ease-out after:content-[''] hover:after:scale-x-100"
              >
                {nav("contact")} →
              </Link>
            </AnimatedSectionHeading>
          </div>

          <div>
            <AnimatedSectionHeading>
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
            </AnimatedSectionHeading>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/40">
            © 2026 KAY TECH. {f("rights")}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href={`/${locale}/privacy-policy`}
              className="text-xs text-white/50 transition-colors hover:text-coral"
            >
              {locale === "sv" ? "Integritetspolicy" : "Privacy Policy"}
            </Link>

            <div className="flex items-center gap-4 text-xs font-semibold">
              <Link
                href="/sv"
                className={`text-xs transition-colors hover:text-coral ${
                  locale === "sv" ? "text-coral" : "text-white/50"
                }`}
              >
                SV
              </Link>

              <span className="text-white/20">|</span>

              <Link
                href="/en"
                className={`text-xs transition-colors hover:text-coral ${
                  locale === "en" ? "text-coral" : "text-white/50"
                }`}
              >
                EN
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
