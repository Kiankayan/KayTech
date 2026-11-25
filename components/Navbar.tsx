"use client";

import { useEffect, useState } from "react";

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
          <a href="#home" className="hover:text-coral">
            {labels.home}
          </a>
          <a href="#services" className="hover:text-coral">
            {labels.services}
          </a>
          <a href="#about" className="hover:text-coral">
            {labels.about}
          </a>
          <a href="#contact" className="hover:text-coral">
            {labels.contact}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-1 rounded-full border p-1 backdrop-blur-md ${
              scrolled
                ? "border-charcoal/10 bg-charcoal/5"
                : "border-white/20 bg-white/10"
            }`}
          >
            <a
              href="/sv"
              aria-current={locale === "sv" ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-500 ease-in-out ${
                locale === "sv"
                  ? scrolled
                    ? "bg-charcoal text-white"
                    : "bg-white text-charcoal"
                  : scrolled
                    ? "text-charcoal/60 hover:text-charcoal"
                    : "text-white/70 hover:text-white"
              }`}
            >
              SV
            </a>

            <a
              href="/en"
              aria-current={locale === "en" ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-500 ease-in-out ${
                locale === "en"
                  ? scrolled
                    ? "bg-charcoal text-white"
                    : "bg-white text-charcoal"
                  : scrolled
                    ? "text-charcoal/60 hover:text-charcoal"
                    : "text-white/70 hover:text-white"
              }`}
            >
              EN
            </a>
          </div>

          <a
            href="#contact"
            className="hidden rounded-full bg-coral px-6 py-3 text-sm font-semibold text-white transition hover:bg-charcoal md:inline-flex"
          >
            {labels.button} →
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-current/20 md:hidden"
          >
            <span className="text-2xl leading-none">
              {mobileMenuOpen ? "×" : "☰"}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className={`border-t px-6 py-6 backdrop-blur-xl md:hidden ${
            scrolled
              ? "border-charcoal/10 bg-cream/95 text-charcoal"
              : "border-white/10 bg-charcoal/95 text-white"
          }`}
        >
          <nav className="flex flex-col gap-6 text-base font-medium">
            <a href="#home" onClick={closeMobileMenu}>
              {labels.home}
            </a>
            <a href="#services" onClick={closeMobileMenu}>
              {labels.services}
            </a>
            <a href="#about" onClick={closeMobileMenu}>
              {labels.about}
            </a>
            <a href="#contact" onClick={closeMobileMenu}>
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
      )}
    </header>
  );
}
