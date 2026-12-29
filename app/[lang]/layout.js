import "../globals.css";
import "@fontsource/raleway/500.css";
import "@fontsource/raleway/600.css";
import "@fontsource/raleway/700.css";
import "@fontsource/raleway/800.css";
import "@fontsource/poppins/300.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import Analytics from "@/components/Analytics";
import { LOCALES, DEFAULT_LOCALE, getDict, href, buildAlternates } from "@/lib/i18n";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export function generateMetadata({ params }) {
  const lang = params.lang;
  const d = getDict(lang).meta;
  const ogImage = lang === "en" ? "/images/og-statim-en.jpg" : "/images/og-statim-fr.jpg";
  return {
    metadataBase: new URL("https://www.statim-management.fr"),
    title: { default: d.defaultTitle, template: d.titleTemplate },
    description: d.defaultDescription,
    verification: { google: "90snUl6xWle4qAS2pgBCX033GwkzOvaY4_Ab6dwL-LY" },
    alternates: buildAlternates(lang, "/"),
    openGraph: {
      type: "website",
      locale: lang === "fr" ? "fr_FR" : "en_GB",
      siteName: d.siteName,
      url: href(lang, "/"),
      title: d.ogTitle,
      description: d.ogDescription,
      images: [{ url: ogImage, width: 1200, height: 630, alt: d.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: d.ogTitle,
      description: d.ogDescription,
      images: [ogImage],
    },
  };
}

export default function RootLayout({ children, params }) {
  const lang = LOCALES.includes(params.lang) ? params.lang : DEFAULT_LOCALE;
  const d = getDict(lang);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "STATIM MANAGEMENT",
    description: d.meta.orgDescription,
    url: "https://www.statim-management.fr",
    logo: "https://www.statim-management.fr/images/logo-hr-management.png",
    image: `https://www.statim-management.fr/images/og-statim-${lang === "en" ? "en" : "fr"}.jpg`,
    email: "contact@statim-management.fr",
    foundingDate: "2010",
    sameAs: [
      "https://www.linkedin.com/in/pierre-chevalier-drh-externalise/",
      "https://share.google/PGJTM4DxKrctL1xr5",
    ],
    founder: {
      "@type": "Person",
      name: "Pierre Chevalier",
      url: "https://www.linkedin.com/in/pierre-chevalier-drh-externalise/",
      sameAs: [
        "https://www.linkedin.com/in/pierre-chevalier-drh-externalise/",
        "https://www.drh-externalise.com/",
      ],
    },
    areaServed: [{ "@type": "Country", name: "France" }, { "@type": "Place", name: "Europe" }],
    address: {
      "@type": "PostalAddress",
      streetAddress: "5 rue des Filles du Calvaire",
      postalCode: "75003",
      addressLocality: "Paris",
      addressCountry: "FR",
    },
    knowsAbout: d.meta.knowsAbout,
  };

  return (
    <html lang={d.htmlLang}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body>
        <Header lang={lang} />
        <main id="contenu">{children}</main>
        <Footer lang={lang} />
        <CookieConsent lang={lang} />
        <Analytics />
      </body>
    </html>
  );
}
