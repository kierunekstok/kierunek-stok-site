import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kierunekstok.pl"),
  title: "Kierunek: Stok | Przewodnik po nartach, stokach i klimacie gor",
  description:
    "Przewodnik o nartach, stokach i zimowym klimacie. Konkretne opisy, poradniki dla poczatkujacych i baza pod rozwoj portalu.",
  keywords: [
    "narty",
    "stoki",
    "infrastruktura stokow",
    "poczatki na nartach",
    "newsy narciarskie",
    "wydarzenia narciarskie",
    "poradnik narciarski",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kierunek: Stok | Przewodnik po nartach, stokach i klimacie gor",
    description:
      "Przewodnik o nartach, stokach i zimowym klimacie. Konkretne opisy, poradniki dla poczatkujacych i format gotowy pod dalsza rozbudowe portalu.",
    url: "/",
    siteName: "Kierunek: Stok",
    locale: "pl_PL",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        alt: "Kierunek: Stok",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kierunek: Stok | Przewodnik po nartach, stokach i klimacie gor",
    description:
      "Przewodnik o nartach, stokach i zimowym klimacie. Konkretne opisy, poradniki dla poczatkujacych i gotowa baza pod portal.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;700&family=Manrope:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Przejdz do tresci
        </a>
        {children}
      </body>
    </html>
  );
}
