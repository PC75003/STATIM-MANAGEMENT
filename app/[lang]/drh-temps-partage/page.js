import Link from "next/link";
import PageHero from "@/components/PageHero";
import { SERVICE_ORDER, SERVICES } from "@/lib/services";
import { getDict, href, buildAlternates, SITE_URL } from "@/lib/i18n";

const SLUG = "drh-temps-partage";

export function generateMetadata({ params }) {
  const d = getDict(params.lang).drhTempsPartage;
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: buildAlternates(params.lang, `/${SLUG}`),
    openGraph: { title: d.metaTitle, description: d.metaDescription, url: href(params.lang, `/${SLUG}`) },
  };
}

export default function Page({ params }) {
  const lang = params.lang;
  const dict = getDict(lang);
  const d = dict.drhTempsPartage;
  const L = (p) => href(lang, p);
  const url = `${SITE_URL}${L(`/${SLUG}`)}`;
  const services = SERVICE_ORDER.map((slug) => ({ slug, label: SERVICES[lang][slug].nav }));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: d.title,
    serviceType: d.title,
    description: d.metaDescription,
    url,
    areaServed: [{ "@type": "Country", name: "France" }, { "@type": "Place", name: "Europe" }],
    provider: { "@type": "ProfessionalService", name: "STATIM MANAGEMENT", url: SITE_URL },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHero
        lang={lang}
        eyebrow={d.eyebrow}
        title={d.title}
        lead={d.lead}
        bgImage="/images/drh.webp"
        breadcrumb={[{ label: dict.nav.solutions, href: L("/solutions-rh") }, { label: d.breadcrumb }]}
      />

      <section className="section">
        <div className="container split">
          <div className="prose">
            {d.intro.map((p, i) => <p key={i}>{p}</p>)}

            <h2>{d.whatTitle}</h2>
            <p>{d.whatText}</p>

            <h2>{d.diffTitle}</h2>
            <p>{d.diffText}</p>
            <p><Link href={L("/drh-externalisee")} className="value-link">{d.diffLink}</Link></p>

            <h2>{d.whenTitle}</h2>
            <ul>{d.when.map((w, i) => <li key={i}>{w}</li>)}</ul>
          </div>

          <aside>
            <div className="aside-card">
              <h3>{d.eyebrow}</h3>
              <ul className="aside-list" style={{ marginBottom: 0 }}>
                <li><strong>{lang === "en" ? "Format" : "Format"}</strong> — {lang === "en" ? "A few days a month" : "Quelques jours par mois"}</li>
                <li><strong>{lang === "en" ? "Mode" : "Modalité"}</strong> — {lang === "en" ? "On-site or remote" : "Sur site ou à distance"}</li>
                <li><strong>{lang === "en" ? "Companies" : "Entreprises"}</strong> — {lang === "en" ? "SMEs and mid-caps" : "PME et ETI"}</li>
                <li><strong>{lang === "en" ? "First contact" : "Premier contact"}</strong> — {lang === "en" ? "Free assessment" : "Pré-diagnostic offert"}</li>
              </ul>
              <Link href={L("/contact")} className="btn btn-accent" style={{ marginTop: "1.4rem" }}>
                {dict.common.ctaDiagnosticShort}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>{d.scopeTitle}</h2>
            <p>{d.scopeLead}</p>
          </div>
          <div className="prose" style={{ maxWidth: "720px" }}>
            <ul>
              {services.map((s) => (
                <li key={s.slug}><Link href={L(`/${s.slug}`)} className="value-link">{s.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose" style={{ maxWidth: "820px" }}>
            <h2>{d.territoryTitle}</h2>
            <p>{d.territoryText}</p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="prose" style={{ marginInline: "auto" }}>
            <h2>{d.faqTitle}</h2>
            {d.faq.map(([q, a], i) => (
              <div key={i}>
                <h3>{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ctastrip">
        <div className="container ctastrip-inner">
          <h2>{d.ctaTitle}</h2>
          <p>{d.ctaText}</p>
          <Link href={L("/contact")} className="btn btn-accent">{dict.common.ctaDiagnostic}</Link>
        </div>
      </section>
    </>
  );
}
