import { PageShell } from "../../components/page-shell";
import { SectionHeading } from "../../components/section-heading";
import { SiteHeader } from "../../components/site-header";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSlopeBySlug, slopes } from "../../lib/content";

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return slopes.map((slope) => ({ slug: slope.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const slope = getSlopeBySlug(slug);

  if (!slope) {
    return {
      title: "Stok nie znaleziony | Kierunek: Stok",
    };
  }

  return {
    title: `${slope.name} | Kierunek: Stok`,
    description: `${slope.name} w ${slope.location}. ${slope.intro}`,
    alternates: {
      canonical: `/stoki/${slope.slug}`,
    },
    openGraph: {
      title: `${slope.name} | Kierunek: Stok`,
      description: `${slope.name} w ${slope.location}. ${slope.intro}`,
      url: `/stoki/${slope.slug}`,
      images: ["/og-image.svg"],
    },
  };
}

export default async function SlopePage({ params }: PageProps) {
  const { slug } = await params;
  const slope = getSlopeBySlug(slug);

  if (!slope) {
    notFound();
  }

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: slope.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <SiteHeader
        asideLabel="Ocena kierunku"
        asideTitle={slope.opinion}
        eyebrow="Wzor podstrony stoku"
        heroClassName="hero-subpage"
        lead={slope.location}
        navLinks={[
          { href: "/", label: "Start" },
          { href: "/stoki", label: "Stoki" },
          { href: "/#poczatki-na-nartach", label: "Poczatki" },
          { href: "/#newsy-i-wydarzenia", label: "Newsy" },
        ]}
        supportingCopy={slope.intro}
        title={slope.name}
        actions={
          <>
            <Link className="button button-primary" href="/">
              Wroc na strone glowna
            </Link>
            <Link className="button button-secondary" href="/stoki">
              Zobacz pozostale stoki
            </Link>
          </>
        }
      />

      <main id="main-content">
        <section className="section">
          <SectionHeading
            tag="Profil osrodka"
            title="Gotowy szablon pod opis pojedynczego stoku, SEO i dalsze rozbudowywanie bazy."
          />

          <div className="slope-grid slope-grid-single">
            <article className="slope-card">
              <div className="slope-card-header">
                <div>
                  <h3>Kluczowe informacje</h3>
                  <p>Slug: /stoki/{slope.slug}</p>
                </div>
                <span className="badge">szablon detail page</span>
              </div>
              <ul className="feature-list">
                <li>
                  <strong>Region:</strong> {slope.region}
                </li>
                <li>
                  <strong>Dla kogo:</strong> {slope.bestFor}
                </li>
                <li>
                  <strong>Plan wyjazdu:</strong> {slope.travelTime}
                </li>
                <li>
                  <strong>Atmosfera:</strong> {slope.atmosphere}
                </li>
                <li>
                  <strong>Poziom tras:</strong> {slope.level}
                </li>
                <li>
                  <strong>Kraj:</strong> {slope.country}
                </li>
                <li>
                  <strong>Rodzaj wyciagow:</strong> {slope.lifts}
                </li>
                <li>
                  <strong>Parking:</strong> {slope.parking}
                </li>
                <li>
                  <strong>Gastronomia:</strong> {slope.gastronomy}
                </li>
                <li>
                  <strong>Szkolka:</strong> {slope.school}
                </li>
                <li>
                  <strong>Wypozyczalnia:</strong> {slope.rental}
                </li>
                <li>
                  <strong>Atrakcje dla rodzin:</strong> {slope.family}
                </li>
                <li>
                  <strong>Noclegi w poblizu:</strong> {slope.lodging}
                </li>
              </ul>
            </article>

            <article className="project-card">
              <p>
                Ten szablon jest juz gotowy nie tylko pod routing Next.js, ale tez pod dalsza
                rozbudowe redakcyjna. Mozna do niego dokladac galerie, warunki, ceny, mape dojazdu,
                opinie rodzin, sezonowe aktualizacje i mocniejsze linkowanie wewnetrzne.
              </p>
            </article>
          </div>
        </section>

        <section className="section detail-sections">
          <div className="detail-grid">
            <article className="topic-card">
              <h3>Dla kogo jest ten stok</h3>
              <p>
                {slope.name} najlepiej sprawdzi sie dla osob, ktore cenia {slope.bestFor}. To dobry
                kierunek, gdy liczy sie nie tylko sama jazda, ale tez przewidywalnosc dnia i sensowna
                logistyka.
              </p>
            </article>
            <article className="topic-card">
              <h3>Jak planowac wyjazd</h3>
              <p>
                Ten osrodek warto ustawic jako {slope.travelTime}. Taki profil wyjazdu pozwala lepiej
                wykorzystac potencjal miejsca i nie rozbijac dnia na zbedne dojazdy i chaos.
              </p>
            </article>
            <article className="topic-card">
              <h3>Klimat miejsca</h3>
              <p>
                Dominujacy charakter osrodka to {slope.atmosphere}. To wazne przy wyborze miejsca,
                bo odczucie dnia na stoku czesto zalezy nie tylko od tras, ale od calego otoczenia.
              </p>
            </article>
          </div>
        </section>

        <section className="section detail-sections">
          <SectionHeading
            tag="Mocne strony"
            title="Najwazniejsze argumenty, dla ktorych ten kierunek moze miec sens."
          />
          <div className="detail-grid">
            {slope.strengths.map((item) => (
              <article className="topic-card" key={item}>
                <h3>Mocny punkt</h3>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section detail-sections">
          <SectionHeading
            tag="Plan dnia"
            title="Prosty schemat, jak ukladac wyjazd, zeby wykorzystac potencjal osrodka."
          />
          <div className="detail-stack">
            {slope.dayPlan.map((item, index) => (
              <article className="news-card" key={item}>
                <p className="news-meta">Etap {index + 1}</p>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section detail-sections">
          <SectionHeading
            tag="FAQ"
            title="Pytania, ktore naturalnie wspieraja czytelnika i rozbudowe tej podstrony pod SEO."
          />
          <div className="detail-stack">
            {slope.faq.map((item) => (
              <article className="topic-card faq-card" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section detail-sections">
          <SectionHeading
            tag="Powiazane przejscia"
            title="Naturalne miejsca do rozbudowywania linkowania wewnetrznego."
          />
          <div className="detail-grid">
            <article className="topic-card">
              <h3>Powrot do katalogu</h3>
              <p>Ta podstrona powinna prowadzic z powrotem do indeksu wszystkich osrodkow.</p>
              <Link className="text-link" href="/stoki">
                Zobacz wszystkie stoki
              </Link>
            </article>
            <article className="topic-card">
              <h3>Poradniki dla poczatkujacych</h3>
              <p>W kolejnych etapach warto spinac opisy stokow z poradnikami dla konkretnych grup.</p>
              <Link className="text-link" href="/#poczatki-na-nartach">
                Przejdz do poradnikow
              </Link>
            </article>
            <article className="topic-card">
              <h3>Newsy i wydarzenia</h3>
              <p>Strony stokow moga byc zasilane newsami sezonowymi, zmianami tras i eventami.</p>
              <Link className="text-link" href="/#newsy-i-wydarzenia">
                Zobacz blok newsow
              </Link>
            </article>
          </div>
        </section>

        <section className="section detail-sections">
          <SectionHeading
            tag="Co dalej"
            title="Ten szablon mozna teraz rozbudowac o konkretne bloki redakcyjne i SEO."
          />
          <div className="roadmap-grid roadmap-grid-detail">
            <article className="roadmap-card">FAQ o stoku</article>
            <article className="roadmap-card">Mapa dojazdu</article>
            <article className="roadmap-card">Warunki i sezon</article>
            <article className="roadmap-card">Ceny i skipassy</article>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
