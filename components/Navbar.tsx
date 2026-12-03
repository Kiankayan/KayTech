"use client";

import { Link } from "../i18n/navigation";
import useNavbar from "./navbar/useNavbar";
import NavbarLinks from "./navbar/NavbarLinks";

type NavbarProps = {
  locale: string;
  labels: {
    home: string;
    services: string;
    about: string;
    contact: string;
    button: string;
  };
};

export default function Navbar({ locale, labels }: NavbarProps) {
  const {
    mobileMenuOpen,
    setMobileMenuOpen,
    activeSection,
    setActiveSection,
    selectedLocale,
    isAnimating,
    pathname,
    solidNavbar,
    changeLocale,
    closeMobileMenu,
  } = useNavbar(locale);

  const navItems = [
    { label: labels.home, href: "/#home", section: "home" },
    { label: labels.services, href: "/#services", section: "services" },
    { label: labels.about, href: "/#about", section: "about" },
    { label: labels.contact, href: "/#contact", section: "contact" },
  ] as const;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color,box-shadow,backdrop-filter] duration-500 ease-in-out ${
        solidNavbar
          ? "border-b border-charcoal/10 bg-cream/95 text-charcoal shadow-md backdrop-blur-md"
          : "border-b border-transparent bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 sm:py-7 lg:px-12">
        <a
          href={`/${locale}#home`}
          className="text-2xl font-bold tracking-tight"
        >
          KAY<span className="text-coral">.</span>TECH
        </a>

        <nav className="hidden items-center gap-10 text-sm font-medium md:flex">
          <NavbarLinks
            items={navItems}
            activeSection={activeSection}
            onNavigate={setActiveSection}
          />
        </nav>

        <div className="flex items-center gap-3">
          <div
            className={`relative flex items-center rounded-full border p-1 backdrop-blur-md ${
              solidNavbar
                ? "border-charcoal/10 bg-charcoal/5"
                : "border-white/20 bg-white/10"
            }`}
          >
            <span
              className={`absolute bottom-1 left-1 top-1 w-[calc(50%_-_4px)] rounded-full ${
                isAnimating
                  ? "transition-transform duration-300 ease-in-out"
                  : "transition-none"
              } ${
                selectedLocale === "en" ? "translate-x-full" : "translate-x-0"
              } ${solidNavbar ? "bg-charcoal" : "bg-white"}`}
            />

            <Link
              href={pathname}
              locale="sv"
              onClick={(event) => {
                event.preventDefault();
                changeLocale("sv");
              }}
              aria-current={selectedLocale === "sv" ? "page" : undefined}
              className={`relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                selectedLocale === "sv"
                  ? solidNavbar
                    ? "text-white"
                    : "text-charcoal"
                  : solidNavbar
                    ? "text-charcoal/60 hover:text-charcoal"
                    : "text-white/70 hover:text-white"
              }`}
            >
              SV
            </Link>

            <Link
              href={pathname}
              locale="en"
              onClick={(event) => {
                event.preventDefault();
                changeLocale("en");
              }}
              aria-current={selectedLocale === "en" ? "page" : undefined}
              className={`relative z-10 rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                selectedLocale === "en"
                  ? solidNavbar
                    ? "text-white"
                    : "text-charcoal"
                  : solidNavbar
                    ? "text-charcoal/60 hover:text-charcoal"
                    : "text-white/70 hover:text-white"
              }`}
            >
              EN
            </Link>
          </div>

          <Link
            href="/#contact"
            className="hidden rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal md:inline-flex"
          >
            {labels.button} →
          </Link>

          <button
            type="button"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mr-3 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-current/20 md:hidden"
          >
            <span className="relative flex h-5 w-6 flex-col justify-between">
              <span
                className={`h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
                  mobileMenuOpen
                    ? "translate-y-[9px] rotate-45"
                    : "translate-y-0 rotate-0"
                }`}
              />

              <span
                className={`h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
                  mobileMenuOpen
                    ? "scale-x-0 opacity-0"
                    : "scale-x-100 opacity-100"
                }`}
              />

              <span
                className={`h-0.5 w-6 rounded-full bg-current transition-all duration-300 ease-in-out ${
                  mobileMenuOpen
                    ? "-translate-y-[9px] -rotate-45"
                    : "translate-y-0 rotate-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-in-out md:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`border-t px-6 py-6 backdrop-blur-xl transition-[background-color,border-color,color,backdrop-filter,transform] duration-500 ease-in-out ${
              mobileMenuOpen ? "translate-y-0" : "-translate-y-3"
            } ${
              solidNavbar
                ? "border-charcoal/10 bg-cream/95 text-charcoal"
                : "border-white/10 bg-charcoal/95 text-white"
            }`}
          >
            <nav className="flex flex-col gap-6 text-base font-medium">
              <NavbarLinks
                items={navItems}
                activeSection={activeSection}
                mobile
                onNavigate={(section) => {
                  setActiveSection(section);
                  closeMobileMenu();
                }}
              />

              <Link
                href="/#contact"
                onClick={closeMobileMenu}
                className="mt-2 inline-flex justify-center rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal"
              >
                {labels.button} →
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
