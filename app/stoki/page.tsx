import { PageShell } from "../components/page-shell";
import { SectionHeading } from "../components/section-heading";
import { SiteHeader } from "../components/site-header";
import { SlopeSummaryCard } from "../components/slope-summary-card";
import type { Metadata } from "next";
import { slopes } from "../lib/content";

export const metadata: Metadata = {
  title: "Stoki | Kierunek: Stok",
  description:
    "Przeglad przygotowanych opisow stokow i osrodkow narciarskich. Baza pod dalszy rozwoj katalogu i landingow SEO.",
  alternates: {
    canonical: "/stoki",
  },
};

export default function SlopesIndexPage() {
  return (
    <PageShell>
      <SiteHeader
        asideLabel="Na tym etapie"
        asideTitle={`${slopes.length} przykladowe kierunki juz podpiete pod routing i metadata.`}
        eyebrow="Baza stokow"
        heroClassName="hero-subpage"
        lead="Pierwszy indeks kierunkow narciarskich przygotowany pod katalog, SEO i dalsze rozwijanie podstron o konkretnych osrodkach."
        navLinks={[
          { href: "/", label: "Start" },
          { href: "/stoki", label: "Stoki" },
          { href: "/#poczatki-na-nartach", label: "Poczatki" },
          { href: "/#newsy-i-wydarzenia", label: "Newsy" },
        ]}
        supportingCopy="Kazdy wpis moze byc dalej rozbudowany o warunki, galerie, FAQ, dojazd, ceny i linkowanie wewnetrzne do poradnikow dla poczatkujacych."
        title="Stoki"
      />

      <main id="main-content">
        <section className="section">
          <SectionHeading
            tag="Przeglad osrodkow"
            title="Listing gotowy pod dalsze filtrowanie, tagowanie i rozwijanie katalogu."
          />

          <div className="slope-grid">
            {slopes.map((slope) => (
              <SlopeSummaryCard key={slope.slug} slope={slope} />
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
