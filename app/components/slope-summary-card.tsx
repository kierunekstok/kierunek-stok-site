import type { Slope } from "../lib/content";

type SlopeSummaryCardProps = {
  slope: Slope;
  variant?: "home" | "listing";
};

export function SlopeSummaryCard({
  slope,
  variant = "listing",
}: SlopeSummaryCardProps) {
  const badgeLabel = variant === "home" ? `slug: /stoki/${slope.slug}` : slope.region;
  const ctaLabel =
    variant === "home" ? "Zobacz wzor podstrony stoku" : "Otworz opis stoku";

  return (
    <article className="slope-card">
      <div className="slope-card-header">
        <div>
          <h3>{slope.name}</h3>
          <p>{slope.location}</p>
        </div>
        <span className="badge">{badgeLabel}</span>
      </div>

      <ul className="feature-list">
        {variant === "listing" ? (
          <>
            <li>
              <strong>Dla kogo:</strong> {slope.bestFor}
            </li>
            <li>
              <strong>Poziom tras:</strong> {slope.level}
            </li>
            <li>
              <strong>Atmosfera:</strong> {slope.atmosphere}
            </li>
            <li>
              <strong>Plan wyjazdu:</strong> {slope.travelTime}
            </li>
          </>
        ) : (
          <>
            <li>
              <strong>Poziom tras:</strong> {slope.level}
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
          </>
        )}
      </ul>

      <p className="opinion">{slope.opinion}</p>
      <a className="text-link" href={`/stoki/${slope.slug}`}>
        {ctaLabel}
      </a>
    </article>
  );
}
