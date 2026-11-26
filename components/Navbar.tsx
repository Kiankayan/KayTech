"use client";

import { Link, usePathname, useRouter } from "../i18n/navigation";
import { useEffect, useLayoutEffect, useState } from "react";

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
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedLocale, setSelectedLocale] = useState(locale);
  const [isAnimating, setIsAnimating] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= window.innerHeight - 100);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(
      "#home, #services, #about, #contact",
    );

    const observer = new IntersectionObserver(
      () => {
        const viewportCenter = window.innerHeight / 2;
        const bandTop = window.innerHeight * 0.35;
        const bandBottom = window.innerHeight * 0.65;

        const visibleSections = Array.from(sections).filter((section) => {
          const rect = section.getBoundingClientRect();

          return rect.bottom > bandTop && rect.top < bandBottom;
        });

        if (visibleSections.length === 0) return;

        const currentSection = visibleSections.reduce((closest, section) => {
          const closestRect = closest.getBoundingClientRect();
          const currentRect = section.getBoundingClientRect();

          const closestDistance = Math.abs(
            closestRect.top + closestRect.height / 2 - viewportCenter,
          );

          const currentDistance = Math.abs(
            currentRect.top + currentRect.height / 2 - viewportCenter,
          );

          return currentDistance < closestDistance ? section : closest;
        });

        setActiveSection(currentSection.id);
      },
      {
        rootMargin: "-35% 0px -35% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    setIsAnimating(false);
    setSelectedLocale(locale);
  }, [locale]);

  const changeLocale = (nextLocale: "sv" | "en") => {
    if (nextLocale === locale) return;

    setIsAnimating(true);
    setSelectedLocale(nextLocale);

    window.setTimeout(() => {
      router.replace(pathname, { locale: nextLocale });
    }, 300);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color,box-shadow,backdrop-filter] duration-500 ease-in-out ${
        scrolled
          ? "border-b border-charcoal/10 bg-cream/95 text-charcoal shadow-md backdrop-blur-md"
          : "border-b border-transparent bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 lg:px-12">
        <a href={`/${locale}`} className="text-2xl font-bold tracking-tight">
          KAY<span className="text-coral">.</span>TECH
        </a>

        <nav className="hidden items-center gap-10 text-sm font-medium md:flex">
          <a
            href="#home"
            onClick={() => setActiveSection("home")}
            className={`relative after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
              activeSection === "home"
                ? "after:scale-x-100"
                : "after:scale-x-0 hover:after:scale-x-100"
            }`}
          >
            {labels.home}
          </a>

          <a
            href="#services"
            onClick={() => setActiveSection("services")}
            className={`relative after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
              activeSection === "services"
                ? "after:scale-x-100"
                : "after:scale-x-0 hover:after:scale-x-100"
            }`}
          >
            {labels.services}
          </a>

          <a
            href="#about"
            onClick={() => setActiveSection("about")}
            className={`relative after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
              activeSection === "about"
                ? "after:scale-x-100"
                : "after:scale-x-0 hover:after:scale-x-100"
            }`}
          >
            {labels.about}
          </a>

          <a
            href="#contact"
            onClick={() => setActiveSection("contact")}
            className={`relative after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
              activeSection === "contact"
                ? "after:scale-x-100"
                : "after:scale-x-0 hover:after:scale-x-100"
            }`}
          >
            {labels.contact}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div
            className={`relative flex items-center rounded-full border p-1 backdrop-blur-md ${
              scrolled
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
              } ${scrolled ? "bg-charcoal" : "bg-white"}`}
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
                  ? scrolled
                    ? "text-white"
                    : "text-charcoal"
                  : scrolled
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
                  ? scrolled
                    ? "text-white"
                    : "text-charcoal"
                  : scrolled
                    ? "text-charcoal/60 hover:text-charcoal"
                    : "text-white/70 hover:text-white"
              }`}
            >
              EN
            </Link>
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal md:inline-flex"
          >
            {labels.button} →
          </a>

          <button
            type="button"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-current/20 md:hidden"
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
              scrolled
                ? "border-charcoal/10 bg-cream/95 text-charcoal"
                : "border-white/10 bg-charcoal/95 text-white"
            }`}
          >
            <nav className="flex flex-col gap-6 text-base font-medium">
              <a
                href="#home"
                onClick={() => {
                  setActiveSection("home");
                  closeMobileMenu();
                }}
                className={`relative w-fit after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
                  activeSection === "home"
                    ? "after:scale-x-100"
                    : "after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {labels.home}
              </a>

              <a
                href="#services"
                onClick={() => {
                  setActiveSection("services");
                  closeMobileMenu();
                }}
                className={`relative w-fit after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
                  activeSection === "services"
                    ? "after:scale-x-100"
                    : "after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {labels.services}
              </a>

              <a
                href="#about"
                onClick={() => {
                  setActiveSection("about");
                  closeMobileMenu();
                }}
                className={`relative w-fit after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
                  activeSection === "about"
                    ? "after:scale-x-100"
                    : "after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {labels.about}
              </a>

              <a
                href="#contact"
                onClick={() => {
                  setActiveSection("contact");
                  closeMobileMenu();
                }}
                className={`relative w-fit after:absolute after:-bottom-2 after:left-0 after:h-px after:w-full after:origin-left after:bg-current after:transition-transform after:duration-300 after:ease-out after:content-[''] ${
                  activeSection === "contact"
                    ? "after:scale-x-100"
                    : "after:scale-x-0 hover:after:scale-x-100"
                }`}
              >
                {labels.contact}
              </a>

              <a
                href="#contact"
                onClick={closeMobileMenu}
                className="mt-2 inline-flex justify-center rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal"
              >
                {labels.button} →
              </a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
