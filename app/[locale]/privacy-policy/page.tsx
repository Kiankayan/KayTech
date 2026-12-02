import { getLocale } from "next-intl/server";
import AnimatedSectionHeading from "@/components/AnimatedSectionHeading";

export default async function PrivacyPolicyPage() {
  const locale = await getLocale();
  const isSwedish = locale === "sv";

  return (
    <main className="min-h-screen bg-cream px-6 py-32 text-charcoal">
      <div className="mx-auto max-w-4xl">
        <AnimatedSectionHeading>
          <h1 className="mb-8 text-4xl font-bold">
            {isSwedish ? "Integritetspolicy" : "Privacy Policy"}
          </h1>
        </AnimatedSectionHeading>

        <AnimatedSectionHeading delay={0.15}>
          <p className="mb-8 text-sm text-charcoal/60">
            {isSwedish
              ? "Senast uppdaterad: 28 november 2026"
              : "Last updated: November 28, 2026"}
          </p>
        </AnimatedSectionHeading>

        <section className="space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish ? "1. Om policyn" : "1. About this policy"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "KAY TECH värnar om din integritet. Den här policyn beskriver hur personuppgifter hanteras när du besöker webbplatsen eller kontaktar oss."
                : "KAY TECH values your privacy. This policy explains how personal data is handled when you visit the website or contact us."}
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish
                ? "2. Uppgifter som samlas in"
                : "2. Information we collect"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "När du använder kontaktformuläret kan vi samla in ditt namn, din e-postadress, företagsnamn (om du anger det), vilken tjänst du är intresserad av samt meddelandet du skickar."
                : "When you use the contact form, we may collect your name, email address, company name (if provided), the service you are interested in, and the message you submit."}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p>
              {isSwedish
                ? "Vi använder uppgifterna för att läsa, besvara och följa upp din förfrågan."
                : "We use this information to review, respond to, and follow up on your inquiry."}
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish ? "3. Rättslig grund" : "3. Legal basis"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "När du kontaktar KAY TECH angående våra tjänster behandlas dina uppgifter för att kunna hantera din förfrågan och vid behov vidta åtgärder inför ett eventuellt avtal. Den rättsliga grunden är då att vidta åtgärder på din begäran innan ett avtal ingås."
                : "When you contact KAY TECH about our services, your information is processed to handle your inquiry and, where relevant, take steps before entering into a potential agreement. The legal basis is taking steps at your request before entering into a contract."}
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish
                ? "4. Kontaktformulär och Formspree"
                : "4. Contact form and Formspree"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "Kontaktformuläret hanteras med hjälp av Formspree. När du skickar ett meddelande överförs uppgifterna till Formspree för att behandla din förfrågan och skicka den till vår kontaktadress."
                : "The contact form uses Formspree. When you submit a message, your information is transferred to Formspree to process your inquiry and deliver it to our contact email address."}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p>
              {isSwedish ? "Läs mer i " : "Learn more in "}
              <a
                href="https://formspree.io/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Formspree's privacy policy
              </a>
              .
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish ? "5. Google Maps" : "5. Google Maps"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "Kontaktsidan innehåller en inbäddad karta från Google Maps. När kartan laddas kan Google samla in teknisk information, till exempel IP-adress, webbläsar- och enhetsinformation."
                : "The contact page contains an embedded Google Maps map. When the map loads, Google may collect technical information such as your IP address, browser and device information."}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p>
              {isSwedish ? "Läs mer i " : "Learn more in "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Google's privacy policy
              </a>
              .
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish
                ? "6. Bokning via Calendly"
                : "6. Booking through Calendly"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "Vi använder Calendly för att låta besökare boka möten. Calendlys funktion laddas först när du klickar på bokningsknappen. Om du väljer att boka ett möte kan Calendly samla in uppgifter som namn och e-postadress samt information som behövs för bokningen."
                : "We use Calendly to allow visitors to book meetings. Calendly's functionality loads only when you click the booking button. If you choose to book a meeting, Calendly may collect information such as your name and email address, as well as details needed for the booking."}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p>
              {isSwedish ? "Läs mer i " : "Learn more in "}
              <a
                href="https://calendly.com/legal/privacy-notice"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Calendly's privacy notice
              </a>
              .
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish
                ? "7. Lagring och radering"
                : "7. Data retention and deletion"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "Personuppgifter sparas endast så länge de behövs för att hantera och följa upp din förfrågan. När uppgifterna inte längre behövs raderas de, om det inte finns en rättslig skyldighet att spara dem längre."
                : "Personal data is retained only for as long as necessary to handle and follow up on your inquiry. When the information is no longer needed, it is deleted unless there is a legal obligation to retain it for longer."}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p>
              {isSwedish
                ? "Uppgifter som skickas via kontaktformuläret behandlas av Formspree. Radering av uppgifter kan även behöva göras i Formsprees system."
                : "Information submitted through the contact form is processed by Formspree. Deletion of information may also need to be carried out in Formspree's system."}
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish ? "8. Dina rättigheter" : "8. Your rights"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "Du har enligt dataskyddslagstiftningen rätt att begära tillgång till dina personuppgifter, få felaktiga uppgifter rättade och i vissa fall få uppgifter raderade. Du kan även begära begränsning av behandlingen och invända mot viss behandling."
                : "Under data protection law, you have the right to request access to your personal data, have inaccurate information corrected and, in certain cases, request deletion. You may also request restriction of processing and object to certain processing."}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p>
              {isSwedish
                ? "Du har också rätt att lämna klagomål till Integritetsskyddsmyndigheten (IMY) om du anser att dina personuppgifter hanteras felaktigt."
                : "You also have the right to lodge a complaint with the Swedish Authority for Privacy Protection (IMY) if you believe your personal data is being handled incorrectly."}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.45}>
            <p>
              <a
                href="https://www.imy.se/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                Integritetsskyddsmyndigheten (IMY)
              </a>
            </p>
          </AnimatedSectionHeading>
        </section>

        <section className="mt-10 space-y-4">
          <AnimatedSectionHeading>
            <h2 className="text-2xl font-semibold">
              {isSwedish ? "9. Personuppgiftsansvarig" : "9. Data controller"}
            </h2>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.15}>
            <p>
              {isSwedish
                ? "KAY TECH drivs av en privatperson. För frågor om hur dina personuppgifter behandlas eller för att utöva dina rättigheter kan du kontakta:"
                : "KAY TECH is operated by an individual. For questions about how your personal data is processed or to exercise your rights, you can contact:"}
            </p>
          </AnimatedSectionHeading>

          <AnimatedSectionHeading delay={0.3}>
            <p>
              <strong>KAY TECH</strong>
              <br />
              <a href="mailto:kaytech.contact@gmail.com" className="underline">
                kaytech.contact@gmail.com
              </a>
            </p>
          </AnimatedSectionHeading>
        </section>
      </div>
    </main>
  );
}
