"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import { usePathname, useRouter } from "../../i18n/navigation";

export default function useNavbar(locale: string) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedLocale, setSelectedLocale] = useState(locale);
  const [isAnimating, setIsAnimating] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const isHomePage = pathname === "/";
  const solidNavbar = scrolled || !isHomePage;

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
    if (!isHomePage) {
      setActiveSection("");
      return;
    }

    const sectionIds = ["home", "services", "about", "contact"];

    const handleScroll = () => {
      if (window.scrollY <= 100) {
        setActiveSection("home");
        return;
      }

      const activationPoint = window.innerHeight * 0.35;

      let currentSection = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (!section) continue;

        if (section.getBoundingClientRect().top <= activationPoint) {
          currentSection = id;
        }
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, locale, isHomePage]);

  useLayoutEffect(() => {
    setIsAnimating(false);
    setSelectedLocale(locale);

    if (isHomePage) {
      setActiveSection("home");
    }
  }, [locale, isHomePage]);

  const changeLocale = (nextLocale: "sv" | "en") => {
    if (nextLocale === locale) return;

    setIsAnimating(true);
    setSelectedLocale(nextLocale);
    setActiveSection("home");

    window.setTimeout(() => {
      router.replace(pathname, { locale: nextLocale });
    }, 300);
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return {
    scrolled,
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
  };
}
