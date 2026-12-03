import Link from "next/link";
import PageHero from "@/components/PageHero";
import { getDict, href, buildAlternates } from "@/lib/i18n";

export function generateMetadata({ params }) {
  const d = getDict(params.lang).faqPage;
  return {
    title: d.metaTitle,
    description: d.metaDescription,
    alternates: buildAlternates(params.lang, "/faq"),
  };
}

export default function Page({ params }) {
  const lang = params.lang;
  const dict = getDict(lang);
  const d = dict.faqPage;
  const L = (p) => href(lang, p);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHero
        lang={lang}
        eyebrow={d.eyebrow}
        title={d.title}
        lead={d.lead}
        bgImage="/images/about.webp"
        breadcrumb={[{ label: d.breadcrumb }]}
      />

      <section className="section">
        <div className="container">
          <div className="prose" style={{ marginInline: "auto" }}>
            {d.items.map(([q, a], i) => (
              <div key={i}>
                <h2>{q}</h2>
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
