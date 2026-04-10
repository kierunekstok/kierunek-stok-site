import test from "node:test";
import assert from "node:assert/strict";
import { parseResort } from "../scripts/slope-data/parsers.mjs";
import { resortSourceConfigs } from "../scripts/slope-data/sources.mjs";
import { validateResortRecord } from "../scripts/slope-data/validators.mjs";

test("parseResort normalizes official snippets for Zieleniec", () => {
  const config = resortSourceConfigs.find((entry) => entry.slug === "zieleniec-sport-arena");

  const parsed = parseResort(config, {
    lifts: `
      <html>
        <head>
          <title>Trasy zjazdowe i biegowe - Zieleniec Sport Arena</title>
          <meta name="description" content="Poznaj trasy zjazdowe i biegowe w Zieleńcu oraz infrastrukturę stoku." />
        </head>
        <body><p>Trasy zjazdowe i biegowe są przygotowane dla narciarzy i snowboardzistów.</p></body>
      </html>
    `,
    rental: `
      <html>
        <head>
          <meta name="description" content="W Zieleniec Sport Arena funkcjonuje wiele wypożyczalni sprzętu narciarskiego." />
        </head>
      </html>
    `,
    skiSchool: `
      <html>
        <head>
          <meta name="description" content="Szkoły narciarskie w Zieleńcu prowadzą lekcje dla dzieci i początkujących." />
        </head>
      </html>
    `,
    parking: `
      <html>
        <head>
          <meta name="description" content="Parkingi w Zieleńcu są dostępne dla gości zimowego ośrodka." />
        </head>
      </html>
    `,
    gastronomy: `
      <html>
        <head>
          <meta name="description" content="Gastronomia w Zieleńcu obejmuje restauracje i miejsca na odpoczynek po nartach." />
        </head>
      </html>
    `,
    accommodationNearby: `
      <html>
        <head>
          <meta name="description" content="Noclegi w Zieleńcu obejmują hotele, pensjonaty i apartamenty blisko stoku." />
        </head>
      </html>
    `,
    familyAttractions: `
      <html>
        <head>
          <meta name="description" content="Szkoły narciarskie oferują zajęcia dla dzieci i początkujących." />
        </head>
      </html>
    `,
  });

  assert.equal(parsed.fields.slug, "zieleniec-sport-arena");
  assert.match(parsed.fields.rental, /wypożyczalni/i);
  assert.match(parsed.fields.skiSchool, /Szkoły narciarskie/i);
  assert.match(parsed.fields.shortRecommendation, /Zieleniec Sport Arena/);
});

test("parseResort extracts structured content for Małe Ciche", () => {
  const config = resortSourceConfigs.find((entry) => entry.slug === "male-ciche");

  const parsed = parseResort(config, {
    lifts: `
      <html>
        <body>
          <h1 class="page-header">Wyciągi</h1>
          <table>
            <tr><th>Wyciągi narciarskie</th><th>Status</th></tr>
            <tr><td>Kolej Zgorzelisko Express</td><td>ok</td></tr>
            <tr><td>Wyciąg orczykowy Duży</td><td>ok</td></tr>
            <tr><td>Wyciąg taśmowy</td><td>ok</td></tr>
          </table>
        </body>
      </html>
    `,
    rental: `
      <html>
        <body>
          <p>Wypożyczalnia u Galicy</p>
          <p>Wypożyczalnia Szałas Pod Wilkiem Zgorzelisko</p>
        </body>
      </html>
    `,
    skiSchool: `
      <html>
        <body>
          <p>Zajęcia indywidualne dedykowane są zarówno dzieciom jak i osobom dorosłym. Program dopasowany jest do ucznia.</p>
          <p>Zajęcia grupowe odbywają się na każdym poziomie zaawansowania.</p>
        </body>
      </html>
    `,
    familyAttractions: `
      <html>
        <body>
          <p>Kursy narciarskie dla dzieci to program specjalnie stworzony dla najmłodszych narciarzy w wieku ok. 4 - 12 lat.</p>
          <h2>8 poziomów zaawansowania</h2>
          <ul>
            <li>Zajęcia odbywają się w małych grupach.</li>
            <li>Zajęcia prowadzone są również na narciarskich torach przeszkód.</li>
          </ul>
        </body>
      </html>
    `,
    gastronomy: `
      <html>
        <body>
          <p>Restauracja Małe Ciche</p>
          <p>Karczma Regionalna Tatrzański Bór</p>
        </body>
      </html>
    `,
    accommodationNearby: `
      <html>
        <body>
          <p>Apartamenty Małe Ciche</p>
          <p>Willa Bustryk</p>
          <p>Dworek Małocichowiański</p>
        </body>
      </html>
    `,
    parking: "<html><body><p>Brak danych</p></body></html>",
  });

  assert.match(parsed.fields.lifts, /Kolej Zgorzelisko Express/i);
  assert.match(parsed.fields.rental, /Wypożyczalnia u Galicy/i);
  assert.match(parsed.fields.gastronomy, /Restauracja Małe Ciche/i);
  assert.match(parsed.fields.accommodationNearby, /Apartamenty Małe Ciche/i);
  assert.equal(parsed.fields.parking, null);
  assert.ok(parsed.notes.length > 0);
});

test("validateResortRecord accepts a complete record", () => {
  const validation = validateResortRecord({
    name: "Test Resort",
    slug: "test-resort",
    officialWebsite: "https://example.com",
    sourceUrls: ["https://example.com"],
    shortRecommendation: "Test",
    lastCheckedAt: new Date().toISOString(),
    lastUpdatedAt: new Date().toISOString(),
    sourceStatus: "active",
    fieldSources: {},
  });

  assert.equal(validation.valid, true);
});

test("validateResortRecord rejects missing required fields", () => {
  const validation = validateResortRecord({
    name: "Broken Resort",
    slug: "",
    officialWebsite: null,
    sourceUrls: [],
    shortRecommendation: "",
    lastCheckedAt: null,
    lastUpdatedAt: null,
    sourceStatus: "broken",
    fieldSources: null,
  });

  assert.equal(validation.valid, false);
  assert.ok(validation.errors.length > 0);
});
