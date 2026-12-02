"use client";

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

let calendlyLoadPromise: Promise<void> | null = null;

function loadCalendly(): Promise<void> {
  if (window.Calendly) {
    return Promise.resolve();
  }

  if (calendlyLoadPromise) {
    return calendlyLoadPromise;
  }

  calendlyLoadPromise = new Promise((resolve, reject) => {
    const stylesheet = document.createElement("link");
    stylesheet.href = "https://assets.calendly.com/assets/external/widget.css";
    stylesheet.rel = "stylesheet";
    document.head.appendChild(stylesheet);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;

    script.onload = () => resolve();

    script.onerror = () => {
      calendlyLoadPromise = null;
      stylesheet.remove();
      script.remove();
      reject(new Error("Could not load Calendly"));
    };

    document.body.appendChild(script);
  });

  return calendlyLoadPromise;
}

export default function CalendlyButton({ locale }: CalendlyButtonProps) {
  const openCalendly = async () => {
    try {
      await loadCalendly();

      window.Calendly?.initPopupWidget({
        url: `https://calendly.com/kian-taklif/kay-tech-introduction-meeting?locale=${locale}`,
      });
    } catch (error) {
      console.error("Could not open Calendly:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={openCalendly}
      className="cursor-pointer rounded-full bg-terracotta px-8 py-4 text-sm font-semibold text-white transition hover:bg-coral"
    >
      {locale === "sv" ? "Boka ett möte" : "Book a meeting"}
    </button>
  );
}
