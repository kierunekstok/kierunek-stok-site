type HeaderLink = {
  href: string;
  label: string;
};

type SiteHeaderProps = {
  eyebrow: string;
  title: string;
  lead: string;
  supportingCopy: string;
  navLinks: HeaderLink[];
  actions?: React.ReactNode;
  asideLabel: string;
  asideTitle: string;
  homeHref?: string;
  heroClassName?: string;
  heroId?: string;
};

export function SiteHeader({
  eyebrow,
  title,
  lead,
  supportingCopy,
  navLinks,
  actions,
  asideLabel,
  asideTitle,
  homeHref = "/",
  heroClassName,
  heroId,
}: SiteHeaderProps) {
  const headerClassName = heroClassName ? `hero ${heroClassName}` : "hero";

  return (
    <header className={headerClassName} id={heroId}>
      <nav className="topbar">
        <a className="brand" href={homeHref}>
          Kierunek: Stok
        </a>
        <div className="topbar-links">
          {navLinks.map((link) => (
            <a href={link.href} key={`${link.href}-${link.label}`}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <section className="hero-content">
        <div className="hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          <p className="supporting-copy">{supportingCopy}</p>
          {actions ? <div className="hero-actions">{actions}</div> : null}
        </div>

        <aside className="hero-card">
          <p className="card-label">{asideLabel}</p>
          <h2>{asideTitle}</h2>
        </aside>
      </section>
    </header>
  );
}
