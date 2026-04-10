import Link from "next/link";
import { PageShell } from "./components/page-shell";
import { RecommendedResortsSection } from "./components/recommended-resorts-section";
import { SectionHeading } from "./components/section-heading";
import { SiteHeader } from "./components/site-header";
import { SlopeSummaryCard } from "./components/slope-summary-card";
import { newsItems, roadmap, slopes, starterGuides } from "./lib/content";

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <PageShell>
      <SiteHeader
        asideLabel="Start projektu"
        asideTitle="Strona, ktora od razu pokazuje uzytkownikowi trzy glowne kierunki."
        eyebrow="Premium, sportowo i bez sciemy"
        heroId="start"
        lead="Przewodnik dla tych, ktorzy chca wejsc w swiat nart, odkrywac nowe stoki i czuc prawdziwy klimat gor."
        navLinks={[
          { href: "#o-projekcie", label: "O projekcie" },
          { href: "#polecane-stoki", label: "Polecane" },
          { href: "/stoki", label: "Stoki" },
          { href: "#poczatki-na-nartach", label: "Poczatki" },
          { href: "#newsy-i-wydarzenia", label: "Newsy" },
          { href: "#social-media", label: "Sociale" },
        ]}
        supportingCopy="Narty, stoki, infrastruktura, poczatki na nartach, wydarzenia i praktyczne informacje. Konkretnie, autentycznie i bez sciemy."
        title="Kierunek: Stok"
        actions={
          <>
            <Link className="button button-primary" href="/stoki">
              Zobacz baze stokow
            </Link>
            <a className="button button-secondary" href="#poczatki-na-nartach">
              Poczatki na nartach
            </a>
            <a
              className="button button-ghost"
              href="https://instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Obserwuj na Instagramie
            </a>
          </>
        }
      />

      <main id="main-content">
        <section className="section intro" id="o-projekcie">
          <SectionHeading
            tag="O projekcie"
            title="Marka dla tych, ktorzy chca wejsc w swiat nart swiadomie i bez chaosu."
          />
          <div className="intro-layout">
            <article className="project-card">
              <p>
                Kierunek: Stok to projekt dla tych, ktorzy chca wejsc w swiat nart swiadomie i
                bez chaosu. To miejsce, w ktorym mozna znalezc opisy stokow, praktyczne
                informacje o infrastrukturze, porady dla poczatkujacych oraz newsy i wydarzenia
                ze swiata narciarstwa.
              </p>
            </article>
            <div className="audience-points">
              <article>
                <h3>Chcesz zaczac jezdzic</h3>
                <p>
                  Dowiesz sie od czego wystartowac, jaki stok wybrac i jak przygotowac pierwszy
                  wyjazd.
                </p>
              </article>
              <article>
                <h3>Szukasz nowych miejsc</h3>
                <p>
                  Poznasz stoki, infrastrukture, warunki i klimat osrodkow, zanim tam pojedziesz.
                </p>
              </article>
              <article>
                <h3>Lubisz konkrety</h3>
                <p>Bez marketingowej waty. Krotko, rzeczowo i z mysla o realnym uzytkowniku.</p>
              </article>
            </div>
          </div>
        </section>

        <RecommendedResortsSection />

        <section className="section pillars-section">
          <SectionHeading
            tag="3 glowne filary"
            title="Strona glowna ma prowadzic prosto do tresci, zamiast probowac pokazac wszystko naraz."
          />
          <div className="pillars-grid">
            <article className="pillar-card" id="stoki">
              <span>Stoki</span>
              <h3>Stoki i infrastruktura</h3>
              <p>
                Szczegolowe opisy stokow wraz z infrastruktura: trasy, wyciagi, parkingi,
                gastronomia, szkolki, wypozyczalnie, zaplecze dla rodzin, noclegi i realna ocena
                miejsca.
              </p>
              <a className="text-link" href="#przykladowe-stoki">
                Przejdz do przykladowych opisow
              </a>
              <Link className="text-link" href="/stoki">
                Otworz listing stokow
              </Link>
            </article>

            <article className="pillar-card" id="poczatki-na-nartach">
              <span>Start</span>
              <h3>Poczatki na nartach</h3>
              <p>
                Praktyczne poradniki dla osob, ktore chca zaczac przygode z nartami. Jak sie
                przygotowac, co zabrac, jak wybrac stok, szkolke, sprzet i jak uniknac
                podstawowych bledow.
              </p>
              <a className="text-link" href="#poradniki-startowe">
                Zobacz bloki dla poczatkujacych
              </a>
            </article>

            <article className="pillar-card" id="newsy-i-wydarzenia">
              <span>Newsy</span>
              <h3>Newsy i wydarzenia</h3>
              <p>
                Najciekawsze informacje ze swiata stokow i narciarskiego klimatu: zawody
                amatorskie, eventy, apres-ski, informacje ze stron stokow i social mediow.
              </p>
              <a className="text-link" href="#aktualnosci">
                Sprawdz format aktualnosci
              </a>
            </article>
          </div>
        </section>

        <section className="section slope-showcase" id="przykladowe-stoki">
          <SectionHeading
            tag="Przykladowe opisy stokow"
            title="Format gotowy pod przyszle pozycjonowanie opisow stokow i rozbudowe portalu."
          />
          <div className="slope-grid">
            {slopes.map((slope) => (
              <SlopeSummaryCard key={slope.slug} slope={slope} variant="home" />
            ))}
          </div>
        </section>

        <section className="section starter-guides" id="poradniki-startowe">
          <SectionHeading
            tag="Poczatki na nartach"
            title="Blok dla tych, ktorzy chca zaczac dobrze, a nie uczyc sie na przypadkowych bledach."
          />
          <div className="topics-grid">
            {starterGuides.map((guide) => (
              <article className="topic-card" key={guide.title}>
                <h3>{guide.title}</h3>
                <p>{guide.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section news-section" id="aktualnosci">
          <SectionHeading
            tag="Newsy i wydarzenia"
            title="Format aktualnosci przygotowany pod regularny content, SEO i przyszle partnerstwa."
          />
          <div className="news-layout">
            <div className="news-list">
              {newsItems.map((item) => (
                <article className="news-card" key={item.title}>
                  <p className="news-meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>

            <aside className="news-source-card">
              <h3>Przyszle zrodla newsow</h3>
              <ul className="feature-list">
                <li>
                  <strong>Wspolprace ze stokami:</strong> bezposrednie informacje od osrodkow
                </li>
                <li>
                  <strong>Research stron internetowych:</strong> komunikaty, kalendarze i nowosci
                </li>
                <li>
                  <strong>Social media:</strong> sygnaly z Instagrama, Facebooka i relacji partnerow
                </li>
              </ul>
            </aside>
          </div>
        </section>

        <section className="section roadmap-section">
          <SectionHeading
            tag="Rozwoj projektu"
            title="Ta wersja strony to baza pod wiekszy portal i marke wokol narciarstwa."
          />
          <div className="roadmap-grid">
            {roadmap.map((item) => (
              <article className="roadmap-card" key={item}>
                {item}
              </article>
            ))}
          </div>
        </section>

        <section className="section social-section" id="social-media">
          <SectionHeading
            tag="Social media i kontakt"
            title="Na start glownym celem jest budowanie marki, uwagi i ruchu wokol tresci."
          />
          <div className="social-panel">
            <p>
              Ruch kierujemy glownie na Instagram i Facebook. Linki nizej to placeholdery do
              podmiany przy uruchomieniu oficjalnych profili.
            </p>
            <div className="social-actions">
              <a className="button button-primary" href="https://instagram.com/" target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a className="button button-secondary social-dark" href="https://facebook.com/" target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a className="button button-secondary social-dark" href="mailto:kontakt@kierunekstok.pl">
                Kontakt
              </a>
            </div>
          </div>
        </section>

        <section className="section quote-band">
          <p>
            Kierunek: Stok ma od razu tlumaczyc, gdzie wejsc, od czego zaczac i po co tu wracac
            przed kolejnym wyjazdem.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <p className="footer-brand">Kierunek: Stok</p>
          <p className="footer-copy">
            Marka o nartach, stokach, infrastrukturze, poczatkach na nartach, wydarzeniach i
            zimowym klimacie. Zbudowana pod szybki start i dalsza rozbudowe w portal contentowy.
          </p>
          <p className="footer-copy">Copyright {currentYear} Kierunek: Stok</p>
        </div>
        <div className="footer-links">
          <Link href="/stoki">Stoki</Link>
          <a href="#poczatki-na-nartach">Poczatki</a>
          <a href="#newsy-i-wydarzenia">Newsy</a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://facebook.com/" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
      </footer>
    </PageShell>
  );
}
