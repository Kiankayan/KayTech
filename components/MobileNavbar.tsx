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

  const pathname = usePathname();
  const router = useRouter();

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

  const changeLocale = (nextLocale: "sv" | "en") => {
    if (nextLocale === locale) return;

    setSelectedLocale(nextLocale);
    setMenuOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <header
      style={{ top: `${viewportOffset}px` }}
      className="fixed inset-x-0 z-[60] border-b border-charcoal/10 bg-cream/95 text-charcoal shadow-md backdrop-blur-md md:hidden"
    >
      <div className="flex items-center justify-between px-4 py-4">
        <a
          href={`/${locale}#home`}
          className="text-2xl font-bold tracking-tight"
        >
          KAY<span className="text-coral">.</span>TECH
        </a>

        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full border border-charcoal/10 bg-charcoal/5 p-1">
            <button
              type="button"
              onClick={() => changeLocale("sv")}
              className={`rounded-full px-3 py-2 text-sm font-semibold ${
                selectedLocale === "sv"
                  ? "bg-charcoal text-white"
                  : "text-charcoal/60"
              }`}
            >
              SV
            </button>

            <button
              type="button"
              onClick={() => changeLocale("en")}
              className={`rounded-full px-3 py-2 text-sm font-semibold ${
                selectedLocale === "en"
                  ? "bg-charcoal text-white"
                  : "text-charcoal/60"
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
            className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/20"
          >
            <span className="text-2xl">{menuOpen ? "×" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-charcoal/10 bg-cream px-6 py-6">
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
