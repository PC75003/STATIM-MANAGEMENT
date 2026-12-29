"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Propriete GA4 de STATIM MANAGEMENT.
const GA_ID = "G-M7GSQS1139";

/**
 * Mesure d'audience Google Analytics 4, conditionnee au consentement RGPD.
 * Le tag n'est charge QUE si l'utilisateur a accepte les cookies
 * (window.__statimConsent === "granted", pose par CookieConsent.js).
 * Aucun cookie ni requete Google n'est emis avant le consentement.
 */
export default function Analytics() {
  const [enabled, setEnabled] = useState(false);
  const pathname = usePathname();
  const firstView = useRef(true);

  // Active GA4 au consentement (deja donne au chargement, ou donne via la banniere).
  useEffect(() => {
    if (window.__statimConsent === "granted") {
      setEnabled(true);
      return;
    }
    const onConsent = (e) => {
      const choice = e?.detail ?? window.__statimConsent;
      if (choice === "granted") setEnabled(true);
    };
    window.addEventListener("statim:consent", onConsent);
    return () => window.removeEventListener("statim:consent", onConsent);
  }, []);

  // Envoie une vue de page a chaque navigation cote client (App Router).
  // La 1re vue est deja envoyee par gtag('config'), on ne la double pas.
  useEffect(() => {
    if (!enabled) return;
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    if (typeof window.gtag !== "function") return;
    window.gtag("event", "page_view", {
      page_path: pathname + window.location.search,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [pathname, enabled]);

  if (!enabled) return null;

  return (
    <>
      <Script
        id="ga4-src"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
