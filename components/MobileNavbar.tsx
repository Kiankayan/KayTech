"use client";

import { Link, usePathname, useRouter } from "../i18n/navigation";
import { useEffect, useState } from "react";

type MobileNavbarProps = {
  locale: string;
  labels: {
    home: string;
    services: string;
    about: string;
    contact: string;
    button: string;
  };
};

export default function MobileNavbar({ locale, labels }: MobileNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedLocale, setSelectedLocale] = useState(locale);
  const [viewportOffset, setViewportOffset] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const isHomePage = pathname === "/";
  const solidNavbar = scrolled || !isHomePage;

  const navItems = [
    { label: labels.home, href: "/#home" },
    { label: labels.services, href: "/#services" },
    { label: labels.about, href: "/#about" },
    { label: labels.contact, href: "/#contact" },
  ];

  useEffect(() => {
    const visualViewport = window.visualViewport;

    const updateViewportOffset = () => {
      setViewportOffset(visualViewport?.offsetTop ?? 0);
    };

    updateViewportOffset();

    window.addEventListener("scroll", updateViewportOffset, {
      passive: true,
    });

    visualViewport?.addEventListener("scroll", updateViewportOffset);
    visualViewport?.addEventListener("resize", updateViewportOffset);

    return () => {
      window.removeEventListener("scroll", updateViewportOffset);
      visualViewport?.removeEventListener("scroll", updateViewportOffset);
      visualViewport?.removeEventListener("resize", updateViewportOffset);
    };
  }, []);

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
    setSelectedLocale(locale);
  }, [locale]);

  const changeLocale = (nextLocale: "sv" | "en") => {
    if (nextLocale === locale) return;

    setSelectedLocale(nextLocale);
    setMenuOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <header
      style={{ top: `${viewportOffset}px` }}
      className={`fixed inset-x-0 z-[60] border-b transition-[background-color,border-color,color,box-shadow,backdrop-filter] duration-500 ease-in-out md:hidden ${
        solidNavbar
          ? "border-charcoal/10 bg-cream/95 text-charcoal shadow-md backdrop-blur-md"
          : "border-transparent bg-transparent text-white"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4">
        <a
          href={`/${locale}#home`}
          className="text-2xl font-bold tracking-tight"
        >
          KAY<span className="text-coral">.</span>TECH
        </a>

        <div className="flex items-center gap-3">
          <div
            className={`relative flex items-center rounded-full border p-1 backdrop-blur-md ${
              solidNavbar
                ? "border-charcoal/10 bg-charcoal/5"
                : "border-white/20 bg-white/10"
            }`}
          >
            <span
              className={`absolute bottom-1 left-1 top-1 w-[calc(50%_-_4px)] rounded-full transition-transform duration-300 ease-in-out ${
                selectedLocale === "en" ? "translate-x-full" : "translate-x-0"
              } ${solidNavbar ? "bg-charcoal" : "bg-white"}`}
            />

            <button
              type="button"
              onClick={() => changeLocale("sv")}
              className={`relative z-10 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-300 ${
                selectedLocale === "sv"
                  ? solidNavbar
                    ? "text-white"
                    : "text-charcoal"
                  : solidNavbar
                    ? "text-charcoal/60"
                    : "text-white/70"
              }`}
            >
              SV
            </button>

            <button
              type="button"
              onClick={() => changeLocale("en")}
              className={`relative z-10 rounded-full px-3 py-2 text-sm font-semibold transition-colors duration-300 ${
                selectedLocale === "en"
                  ? solidNavbar
                    ? "text-white"
                    : "text-charcoal"
                  : solidNavbar
                    ? "text-charcoal/60"
                    : "text-white/70"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-current/20"
          >
            <span className="text-2xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className={`border-t px-6 py-6 backdrop-blur-xl ${
            solidNavbar
              ? "border-charcoal/10 bg-cream/95 text-charcoal"
              : "border-white/10 bg-charcoal/95 text-white"
          }`}
        >
          <div className="flex flex-col gap-6 text-base font-medium">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-coral px-6 py-3 text-center text-white"
            >
              {labels.button} →
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
