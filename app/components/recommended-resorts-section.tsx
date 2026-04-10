import { SectionHeading } from "./section-heading";
import {
  getRecommendedResorts,
  getRecommendedResortsGeneratedAt,
  type RecommendedResort,
} from "../lib/recommended-resorts";

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("pl-PL", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(dateString));
}

function renderValue(value: string | null) {
  return value ?? "Do weryfikacji";
}

export function RecommendedResortsSection() {
  const resorts = getRecommendedResorts();
  const generatedAt = getRecommendedResortsGeneratedAt();

  if (!resorts.length) {
    return null;
  }

  return (
    <section className="section recommended-resorts-section" id="polecane-stoki">
      <SectionHeading
        tag="Oficjalnie aktualizowane dane"
        title="Polecane stoki dla początkujących i średniozaawansowanych"
      />
      <p className="section-lead">
        Wybrane ośrodki narciarskie z dobrą infrastrukturą do nauki i rodzinnych wyjazdów:
        wygodne wyciągi, szkółki, wypożyczalnie, gastronomia i noclegi blisko stoku.
      </p>
      {generatedAt ? (
        <p className="section-meta">Ostatnie odświeżenie danych: {formatDate(generatedAt)}</p>
      ) : null}

      <div className="recommended-resorts-grid">
        {resorts.map((resort) => (
          <article className="recommended-resort-card" key={resort.slug}>
            <div className="recommended-resort-header">
              <div>
                <h3>{resort.name}</h3>
                <p className={`status-pill status-${resort.sourceStatus}`}>{resort.sourceStatus}</p>
              </div>
              <a
                className="text-link"
                href={resort.officialWebsite}
                target="_blank"
                rel="noreferrer"
              >
                Oficjalna strona
              </a>
            </div>

            <p className="recommended-resort-copy">{resort.shortRecommendation}</p>

            <dl className="recommended-resort-details">
              <div>
                <dt>Poziom tras</dt>
                <dd>{renderValue(resort.level)}</dd>
              </div>
              <div>
                <dt>Rodzaj wyciągów</dt>
                <dd>{renderValue(resort.lifts)}</dd>
              </div>
              <div>
                <dt>Parking</dt>
                <dd>{renderValue(resort.parking)}</dd>
              </div>
              <div>
                <dt>Gastronomia</dt>
                <dd>{renderValue(resort.gastronomy)}</dd>
              </div>
              <div>
                <dt>Szkółka</dt>
                <dd>{renderValue(resort.skiSchool)}</dd>
              </div>
              <div>
                <dt>Wypożyczalnia</dt>
                <dd>{renderValue(resort.rental)}</dd>
              </div>
              <div>
                <dt>Atrakcje dla rodzin</dt>
                <dd>{renderValue(resort.familyAttractions)}</dd>
              </div>
              <div>
                <dt>Noclegi w pobliżu</dt>
                <dd>{renderValue(resort.accommodationNearby)}</dd>
              </div>
            </dl>

            <div className="recommended-resort-footer">
              <p>Aktualizacja rekordu: {formatDate(resort.lastUpdatedAt)}</p>
              <p>Sprawdzenie źródeł: {formatDate(resort.lastCheckedAt)}</p>
            </div>

            {resort.notes.length ? (
              <ul className="recommended-resort-notes">
                {resort.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
