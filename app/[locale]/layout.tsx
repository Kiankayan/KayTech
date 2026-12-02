import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/Navbar";
import MobileNavbar from "@/components/MobileNavbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Pick<Props, "params">): Promise<Metadata> {
  const { locale } = await params;

  const isSwedish = locale === "sv";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: isSwedish
        ? "KAY TECH | Digital studio och teknik"
        : "KAY TECH | Digital Studio & Technology",
      template: "%s | KAY TECH",
    },
    description: isSwedish
      ? "KAY TECH är en digital studio i Stockholm som utvecklar moderna webbplatser, system och digitala lösningar för företag."
      : "KAY TECH is a digital studio based in Stockholm, developing modern websites, systems and digital solutions for businesses.",
    openGraph: {
      type: "website",
      siteName: "KAY TECH",
      locale: isSwedish ? "sv_SE" : "en_US",
      title: isSwedish
        ? "KAY TECH | Digital studio och teknik"
        : "KAY TECH | Digital Studio & Technology",
      description: isSwedish
        ? "KAY TECH utvecklar moderna webbplatser, system och digitala lösningar för företag."
        : "KAY TECH develops modern websites, systems and digital solutions for businesses.",
      images: [
        {
          url: "/og-image.png",
          alt: "KAY TECH - Digital Studio & Technology",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isSwedish
        ? "KAY TECH | Digital studio och teknik"
        : "KAY TECH | Digital Studio & Technology",
      description: isSwedish
        ? "KAY TECH utvecklar moderna webbplatser, system och digitala lösningar för företag."
        : "KAY TECH develops modern websites, systems and digital solutions for businesses.",
      images: ["/og-image.png"],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const nav = await getTranslations({
    locale,
    namespace: "Navigation",
  });

  const hero = await getTranslations({
    locale,
    namespace: "Hero",
  });

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "KAY TECH",
      url: siteUrl,
      description:
        "KAY TECH är en digital studio som utvecklar moderna webbplatser, system och digitala lösningar.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Stockholm",
        addressCountry: "SE",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "KAY TECH",
      url: siteUrl,
      inLanguage: ["sv", "en"],
    },
  ];

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={jsonLd} />
        <NextIntlClientProvider>
          <div className="hidden md:block">
            <Navbar
              locale={locale}
              labels={{
                home: nav("home"),
                services: nav("services"),
                about: nav("about"),
                contact: nav("contact"),
                button: hero("button"),
              }}
            />
          </div>

          <MobileNavbar
            locale={locale}
            labels={{
              home: nav("home"),
              services: nav("services"),
              about: nav("about"),
              contact: nav("contact"),
              button: hero("button"),
            }}
          />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
