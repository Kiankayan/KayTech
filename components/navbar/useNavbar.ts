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
