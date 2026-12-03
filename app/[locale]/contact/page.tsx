import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import ContactForm from "@/components/ContactForm";
import CalendlyButton from "@/components/CalendlyButton";
import ContactPageAnimations from "@/components/ContactPageAnimations";
import ParticleGlobe from "@/components/animations/ParticleGlobe";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  const isSwedish = locale === "sv";

  return {
    title: isSwedish
      ? "Kontakta KAY TECH | Boka ett möte"
      : "Contact KAY TECH | Book a Meeting",
    description: isSwedish
      ? "Kontakta KAY TECH i Stockholm för webbutveckling, systemutveckling och IT-konsultation. Berätta om ditt projekt eller boka ett kostnadsfritt introduktionsmöte."
      : "Contact KAY TECH in Stockholm for web development, software development and IT consulting. Tell us about your project or book a free introductory meeting.",
    alternates: {
      canonical: `/${locale}/contact`,
      languages: {
        sv: "/sv/contact",
        en: "/en/contact",
      },
    },
  };
}

export default async function ContactPage() {
  const t = await getTranslations("ContactPage");
  const locale = await getLocale();

  return (
    <main className="min-h-screen bg-cream px-6 py-32 text-charcoal">
      <section className="mx-auto max-w-7xl">
        <ContactPageAnimations className="mb-12 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">
            {t("eyebrow")}
          </p>

          <h1 className="mb-6 text-4xl font-semibold tracking-tight md:text-6xl">
            {t("title")}
          </h1>

          <p className="text-lg leading-relaxed text-charcoal/70">
            {t("description")}
          </p>
        </ContactPageAnimations>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <ContactPageAnimations
            direction="right"
            delay={0.15}
            className="order-1 lg:order-2"
          >
            <ContactForm
              labels={{
                name: t("name"),
                namePlaceholder: t("namePlaceholder"),
                email: t("email"),
                emailPlaceholder: t("emailPlaceholder"),
                company: t("company"),
                companyPlaceholder: t("companyPlaceholder"),
                service: t("service"),
                servicePlaceholder: t("servicePlaceholder"),
                webDevelopment: t("webDevelopment"),
                systemDevelopment: t("systemDevelopment"),
                itConsulting: t("itConsulting"),
                other: t("other"),
                message: t("message"),
                messagePlaceholder: t("messagePlaceholder"),
                submit: t("submit"),
                sending: t("sending"),
                successTitle: t("successTitle"),
                successMessage: t("successMessage"),
                errorTitle: t("errorTitle"),
                errorMessage: t("errorMessage"),
                required: t("required"),
              }}
            />
          </ContactPageAnimations>

          <ContactPageAnimations
            direction="left"
            className="order-2 lg:order-1"
          >
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-coral">
                {locale === "sv" ? "Vårt verksamhetsområde" : "Our location"}
              </p>

              <h2 className="mb-3 text-2xl font-semibold tracking-tight md:text-3xl">
                Stockholm City
              </h2>

              <p className="max-w-xl leading-relaxed text-charcoal/70">
                {locale === "sv"
                  ? "KAY TECH är baserat i Stockholm och erbjuder digitala tjänster och tekniska lösningar på distans."
                  : "KAY TECH is based in Stockholm and provides digital services and technology solutions remotely."}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-charcoal/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d130351.19556258996!2d17.921350826343602!3d59.3039423287295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f763119640bcb%3A0xa80d27d3679d7766!2sStockholm!5e0!3m2!1ssv!2sse!4v1795499309672!5m2!1ssv!2sse"
                title="Google Maps - Stockholm"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </ContactPageAnimations>
        </div>

        <ContactPageAnimations className="mt-24 border-t border-charcoal/10 pt-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="mb-10 max-w-2xl">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">
                  {locale === "sv" ? "Boka ett möte" : "Book a meeting"}
                </p>

                <h2 className="mb-5 text-3xl font-semibold tracking-tight md:text-4xl">
                  {locale === "sv"
                    ? "Vi börjar med ett samtal."
                    : "Let's start with a conversation."}
                </h2>

                <p className="text-lg leading-relaxed text-charcoal/70">
                  {locale === "sv"
                    ? "Boka ett kostnadsfritt introduktionsmöte på 30 minuter med KAY TECH via Google Meet."
                    : "Book a free 30-minute introductory meeting with KAY TECH via Google Meet."}
                </p>
              </div>

              <div className="flex justify-center">
                <CalendlyButton locale={locale} />
              </div>
            </div>

            <div className="w-full">
              <ParticleGlobe />
            </div>
          </div>
        </ContactPageAnimations>
      </section>
    </main>
  );
}
