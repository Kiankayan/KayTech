import { getTranslations } from "next-intl/server";
import ContactForm from "@/components/ContactForm";

export default async function ContactPage() {
  const t = await getTranslations("ContactPage");

  return (
    <main className="min-h-screen bg-cream px-6 py-32 text-charcoal">
      <section className="mx-auto max-w-4xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">
            {t("eyebrow")}
          </p>

          <h1 className="mb-6 text-4xl font-semibold tracking-tight md:text-6xl">
            {t("title")}
          </h1>

          <p className="text-lg leading-relaxed text-charcoal/70">
            {t("description")}
          </p>
        </div>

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
      </section>
    </main>
  );
}
