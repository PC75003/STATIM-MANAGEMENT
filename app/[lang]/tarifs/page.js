import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getDict, href, buildAlternates } from "@/lib/i18n";

export function generateMetadata({ params }) {
  const d = getDict(params.lang).tarifs;
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: buildAlternates(params.lang, "/tarifs"),
  };
}

export default function Page({ params }) {
  const lang = params.lang;
  const dict = getDict(lang);
  const d = dict.tarifs;
  const L = (p) => href(lang, p);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHero
        lang={lang}
        eyebrow={d.eyebrow}
        title={d.title}
        lead={d.lead}
        bgImage="/images/cta.webp"
        breadcrumb={[{ label: d.breadcrumb }]}
      />

      <section className="section">
        <div className="container split">
          <div className="prose">
            {d.intro.map((p, i) => <p key={i}>{p}</p>)}

            <h2>{d.modelTitle}</h2>
            <p>{d.modelText}</p>

            <h2>{d.factorsTitle}</h2>
            <ul>{d.factors.map((f, i) => <li key={i}>{f}</li>)}</ul>

            <h2>{d.compareTitle}</h2>
            <p>{d.compareText}</p>

            <h2>{d.howTitle}</h2>
            <p>{d.howText}</p>
          </div>

          <aside>
            <div className="aside-card">
              <h3>{d.eyebrow}</h3>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800, color: "var(--c-deep)", margin: "0.3rem 0 0.2rem" }}>{d.price}</p>
              <p style={{ fontSize: "0.82rem", color: "var(--c-ink-soft)", margin: "0 0 1.2rem" }}>{d.priceNote}</p>
              <ul className="aside-list" style={{ marginBottom: 0 }}>
                <li><strong>{lang === "en" ? "Billing" : "Facturation"}</strong> — {lang === "en" ? "By the day or half-day" : "À la journée ou demi-journée"}</li>
                <li><strong>{lang === "en" ? "Commitment" : "Engagement"}</strong> — {lang === "en" ? "None, flexible" : "Aucun, modulable"}</li>
                <li><strong>{lang === "en" ? "Quote" : "Devis"}</strong> — {lang === "en" ? "Tailored, after a free assessment" : "Sur-mesure, après pré-diagnostic offert"}</li>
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
