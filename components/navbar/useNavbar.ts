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
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#home, #services, #about, #contact",
      ),
    );

    const handleScroll = () => {
      const activationPoint = window.innerHeight * 0.4;

      const currentSection = sections
        .filter(
          (section) => section.getBoundingClientRect().top <= activationPoint,
        )
        .at(-1);

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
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
