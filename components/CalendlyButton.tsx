"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (options: { url: string }) => void;
    };
  }
}

type CalendlyButtonProps = {
  locale: string;
};

export default function CalendlyButton({ locale }: CalendlyButtonProps) {
  useEffect(() => {
    const stylesheet = document.createElement("link");
    stylesheet.href = "https://assets.calendly.com/assets/external/widget.css";
    stylesheet.rel = "stylesheet";
    document.head.appendChild(stylesheet);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      stylesheet.remove();
      script.remove();
    };
  }, []);

  const openCalendly = () => {
    window.Calendly?.initPopupWidget({
      url: `https://calendly.com/kian-taklif/kay-tech-introduction-meeting?locale=${locale}`,
    });
  };

  return (
    <button
      type="button"
      onClick={openCalendly}
      className="rounded-full bg-terracotta px-8 py-4 text-sm font-semibold text-white transition hover:bg-coral"
    >
      {locale === "sv" ? "Boka ett möte" : "Book a meeting"}
    </button>
  );
}
