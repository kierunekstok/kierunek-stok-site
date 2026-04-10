import {
  compactList,
  extractHeadingTexts,
  extractListItemTexts,
  extractMetaDescription,
  extractOpenGraphDescription,
  extractParagraphTexts,
  extractTableRowTexts,
  extractTitle,
  findSnippet,
  stripHtml,
} from "./html-utils.mjs";
import { normalizeNullableText } from "./validators.mjs";

function getPageInsights(html) {
  const text = stripHtml(html);
  return {
    title: extractTitle(html),
    description: extractMetaDescription(html),
    ogDescription: extractOpenGraphDescription(html),
    headings: extractHeadingTexts(html),
    paragraphs: extractParagraphTexts(html),
    listItems: extractListItemTexts(html),
    tableRows: extractTableRowTexts(html),
    text,
  };
}

function normalizeText(value) {
  return normalizeNullableText(value);
}

function joinReadableList(values, limit = values.length) {
  const uniqueValues = [...new Set(compactList(values).map((value) => value.trim()))].slice(0, limit);

  if (uniqueValues.length === 0) {
    return null;
  }

  if (uniqueValues.length === 1) {
    return uniqueValues[0];
  }

  if (uniqueValues.length === 2) {
    return `${uniqueValues[0]} i ${uniqueValues[1]}`;
  }

  return `${uniqueValues.slice(0, -1).join(", ")} i ${uniqueValues.at(-1)}`;
}

function summarizeSentence(value, maxLength = 240) {
  const normalized = normalizeText(value);

  if (!normalized) {
    return null;
  }

  if (normalized.length <= maxLength) {
    return normalized;
  }

  const shortened = normalized.slice(0, maxLength);
  const lastSpaceIndex = shortened.lastIndexOf(" ");
  return `${shortened.slice(0, Math.max(lastSpaceIndex, 0)).trim()}...`;
}

function trimFromKeyword(value, pattern) {
  const normalized = normalizeText(value);

  if (!normalized) {
    return null;
  }

  const match = normalized.match(pattern);

  if (!match || match.index == null) {
    return normalized;
  }

  return normalized.slice(match.index).trim();
}

function pickMetaOrSnippet(page, patterns, fallback = null) {
  if (!page) {
    return fallback;
  }

  for (const candidate of [page.description, page.ogDescription]) {
    if (candidate && patterns.some((pattern) => pattern.test(candidate))) {
      return normalizeText(candidate);
    }
  }

  for (const paragraph of page.paragraphs ?? []) {
    if (patterns.some((pattern) => pattern.test(paragraph))) {
      return normalizeText(paragraph);
    }
  }

  return normalizeText(findSnippet(page.text, patterns) ?? fallback);
}

function collectParagraphMatches(page, patterns, limit = 2) {
  if (!page) {
    return [];
  }

  return page.paragraphs.filter((paragraph) => patterns.some((pattern) => pattern.test(paragraph))).slice(0, limit);
}

function createSourceArray(...values) {
  return [...new Set(values.flat().filter(Boolean))];
}

function parseCzarnaGora(pages, config) {
  const lifts = getPageInsights(pages.lifts);
  const rental = getPageInsights(pages.rental);
  const skiSchool = getPageInsights(pages.skiSchool);
  const family = getPageInsights(pages.familyAttractions);
  const gastronomy = getPageInsights(pages.gastronomy);
  const accommodation = getPageInsights(pages.accommodationNearby);

  const gastronomyParagraphs = collectParagraphMatches(gastronomy, [/restaur/i, /bar/i, /karczm/i, /menu/i], 3);

  const fields = {
    name: config.name,
    slug: config.slug,
    officialWebsite: config.officialWebsite,
    sourceUrls: Object.values(config.sources),
    level:
      summarizeSentence(
        pickMetaOrSnippet(lifts, [/trasy/i, /każdy znajdzie tu coś dla siebie/i, /stoki/i]),
      ) ??
      "Oficjalna strona komunikuje zróżnicowane trasy narciarskie, ale dokładny podział poziomów wymaga dalszej redakcyjnej klasyfikacji.",
    lifts:
      summarizeSentence(
        pickMetaOrSnippet(lifts, [/trasy zjazdowe/i, /stoki/i, /każdy znajdzie tu coś dla siebie/i]),
      ) ?? null,
    parking:
      summarizeSentence(
        pickMetaOrSnippet(rental, [/parking/i, /wjeździe/i, /parkingów w okolicy/i]),
      ) ?? null,
    gastronomy:
      summarizeSentence(joinReadableList(gastronomyParagraphs, 2), 260) ??
      "Na oficjalnej stronie ośrodka opisano restaurację Panorama, Lobby Bar i Karczmę Czarna Góra.",
    skiSchool:
      summarizeSentence(
        pickMetaOrSnippet(skiSchool, [/indywidualn/i, /grupow/i, /instruktor/i, /nauk/i]),
      ) ?? null,
    rental:
      summarizeSentence(
        pickMetaOrSnippet(rental, [/wypożyczal/i, /serwis/i, /sprzęt/i]),
      ) ?? null,
    familyAttractions:
      summarizeSentence(
        pickMetaOrSnippet(family, [/dzieci/i, /nauk/i, /rodzin/i, /młodych/i]),
      ) ??
      summarizeSentence(
        pickMetaOrSnippet(skiSchool, [/grupow/i, /dzieci/i, /indywidualn/i, /nauk/i]),
      ) ?? null,
    accommodationNearby:
      summarizeSentence(
        pickMetaOrSnippet(accommodation, [/nocleg/i, /apartament/i, /villa/i, /stok/i]),
      ) ?? null,
  };

  return {
    fields,
    fieldSources: {
      level: [config.sources.lifts],
      lifts: [config.sources.lifts],
      parking: [config.sources.parking],
      gastronomy: [config.sources.gastronomy],
      skiSchool: [config.sources.skiSchool],
      rental: [config.sources.rental],
      familyAttractions: createSourceArray(config.sources.familyAttractions, config.sources.skiSchool),
      accommodationNearby: [config.sources.accommodationNearby],
      shortRecommendation: [
        config.sources.lifts,
        config.sources.skiSchool,
        config.sources.rental,
        config.sources.gastronomy,
      ],
    },
    notes: [],
  };
}

function parseZieleniec(pages, config) {
  const lifts = getPageInsights(pages.lifts);
  const rental = getPageInsights(pages.rental);
  const skiSchool = getPageInsights(pages.skiSchool);
  const parking = getPageInsights(pages.parking);
  const gastronomy = getPageInsights(pages.gastronomy);
  const accommodation = getPageInsights(pages.accommodationNearby);

  const fields = {
    name: config.name,
    slug: config.slug,
    officialWebsite: config.officialWebsite,
    sourceUrls: Object.values(config.sources),
    level:
      summarizeSentence(
        pickMetaOrSnippet(lifts, [/poziom trudności/i, /trasy zjazdowe/i, /narciarzy alpejskich/i]),
      ) ??
      "Oficjalna strona opisuje rozbudowaną ofertę tras, ale poziomy trudności wymagają dalszej redakcyjnej klasyfikacji.",
    lifts: summarizeSentence(pickMetaOrSnippet(lifts, [/trasy zjazdowe/i, /warunki/i, /biegowe/i])),
    parking: summarizeSentence(pickMetaOrSnippet(parking, [/parking/i, /miejsc parkingowych/i])),
    gastronomy: summarizeSentence(pickMetaOrSnippet(gastronomy, [/restauracj/i, /obiady/i, /po nartach/i])),
    skiSchool: summarizeSentence(pickMetaOrSnippet(skiSchool, [/dzieci/i, /dorosłych/i, /grupowe/i, /indywidualne/i])),
    rental: summarizeSentence(pickMetaOrSnippet(rental, [/wypożyczalni/i, /sprzęt/i, /narciarsk/i])),
    familyAttractions:
      summarizeSentence(pickMetaOrSnippet(skiSchool, [/dzieci/i, /rodzin/i, /początkują/i])) ??
      "Oficjalna komunikacja szkół narciarskich wskazuje na ofertę dla początkujących i dzieci.",
    accommodationNearby: summarizeSentence(
      pickMetaOrSnippet(accommodation, [/nocleg/i, /pensjonaty/i, /apartamenty/i, /blisko stoku/i]),
    ),
  };

  return {
    fields,
    fieldSources: {
      level: [config.sources.lifts],
      lifts: [config.sources.lifts],
      parking: [config.sources.parking],
      gastronomy: [config.sources.gastronomy],
      skiSchool: [config.sources.skiSchool],
      rental: [config.sources.rental],
      familyAttractions: [config.sources.familyAttractions],
      accommodationNearby: [config.sources.accommodationNearby],
      shortRecommendation: [
        config.sources.lifts,
        config.sources.skiSchool,
        config.sources.rental,
        config.sources.accommodationNearby,
      ],
    },
    notes: [],
  };
}

function parseKotelnica(pages, config) {
  const lifts = getPageInsights(pages.lifts);
  const rental = getPageInsights(pages.rental);
  const skiSchool = getPageInsights(pages.skiSchool);
  const parking = getPageInsights(pages.parking);
  const gastronomy = getPageInsights(pages.gastronomy);
  const accommodation = getPageInsights(pages.accommodationNearby);
  const notes = [];

  const fields = {
    name: config.name,
    slug: config.slug,
    officialWebsite: config.officialWebsite,
    sourceUrls: Object.values(config.sources),
    level:
      summarizeSentence(
        pickMetaOrSnippet(lifts, [/dla wszystkich/i, /pierwszych skręt/i, /rodzin/i]),
      ) ??
      "Oficjalna strona wskazuje, że ośrodek jest komunikowany jako dostępny dla różnych grup narciarzy.",
    lifts: summarizeSentence(pickMetaOrSnippet(lifts, [/ośrodek/i, /tras/i, /narciar/i, /rodzin/i])),
    parking: summarizeSentence(pickMetaOrSnippet(parking, [/dojazd/i, /parking/i, /skibus/i])),
    gastronomy:
      summarizeSentence(pickMetaOrSnippet(gastronomy, [/gastronom/i, /kuchni/i, /apres-ski/i])) ??
      "Oficjalny moduł Kotelnica od Kuchni opisuje zaplecze gastronomiczne i apres-ski.",
    skiSchool: summarizeSentence(pickMetaOrSnippet(skiSchool, [/szko/i, /instruktor/i, /dzieci/i, /dorosł/i])),
    rental: summarizeSentence(pickMetaOrSnippet(rental, [/wypożycz/i, /serwis/i, /szafk/i])),
    familyAttractions:
      summarizeSentence(pickMetaOrSnippet(lifts, [/dzieci/i, /rodzin/i, /dla wszystkich/i])) ??
      "Oficjalna strona komunikuje ofertę przyjazną dla rodzin i osób zaczynających jazdę.",
    accommodationNearby: null,
  };

  if (accommodation.text && !/nocleg|hotel|apartament|pensjonat/i.test(accommodation.text)) {
    notes.push("Oficjalny plan ośrodka nie publikuje jednoznacznej listy noclegów. Pole pozostawiono do dalszej integracji z oficjalnym źródłem.");
  }

  return {
    fields,
    fieldSources: {
      level: [config.sources.lifts],
      lifts: [config.sources.lifts],
      parking: [config.sources.parking],
      gastronomy: [config.sources.gastronomy],
      skiSchool: [config.sources.skiSchool],
      rental: [config.sources.rental],
      familyAttractions: [config.sources.familyAttractions],
      accommodationNearby: [config.sources.accommodationNearby],
      shortRecommendation: [
        config.sources.lifts,
        config.sources.skiSchool,
        config.sources.rental,
        config.sources.gastronomy,
      ],
    },
    notes,
  };
}

function parseMaleCiche(pages, config) {
  const lifts = getPageInsights(pages.lifts);
  const rental = getPageInsights(pages.rental);
  const skiSchool = getPageInsights(pages.skiSchool);
  const family = getPageInsights(pages.familyAttractions);
  const gastronomy = getPageInsights(pages.gastronomy);
  const accommodation = getPageInsights(pages.accommodationNearby);
  const parking = getPageInsights(pages.parking);

  const liftNames = lifts.tableRows
    .slice(1)
    .map((row) => row[0])
    .filter((value) => value && !/pokrywa śniegu|godziny otwarcia/i.test(value));
  const rentalNames = rental.paragraphs
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter((paragraph) => /^Wypożyczalnia/i.test(paragraph))
    .map((paragraph) => paragraph.replace(/\s+/g, " "));
  const gastronomyNames = gastronomy.paragraphs
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter((paragraph) => /^(Restauracja|Karczma|Gospoda|Szałas)/i.test(paragraph));
  const accommodationNames = accommodation.paragraphs
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter((paragraph) =>
      /^(U |Apartamenty|Willa|Dworek|Dom wczasowy|Pokoje|Galicówka|Staszelówka|DW )/i.test(paragraph),
    );

  const skiSchoolSummary =
    summarizeSentence(
      pickMetaOrSnippet(skiSchool, [/dzieci/i, /dorosł/i, /instruktor/i, /grupow/i, /indywidualn/i]),
      260,
    ) ?? null;

  const familySnippet = trimFromKeyword(
    pickMetaOrSnippet(
      family,
      [/kursy narciarskie dla dzieci/i, /małych grupach/i, /torach przeszkód/i, /najmłodszych narciarzy/i],
      null,
    ),
    /Kursy narciarskie dla dzieci/i,
  );

  const familySummary = summarizeSentence(familySnippet, 260) ?? null;

  const fields = {
    name: config.name,
    slug: config.slug,
    officialWebsite: config.officialWebsite,
    sourceUrls: Object.values(config.sources),
    level:
      summarizeSentence(
        trimFromKeyword(
          pickMetaOrSnippet(
            family,
            [/4 - 12 lat/i, /8 poziomów zaawansowania/i, /pierwsze kroki/i, /średnim promieniu/i],
          ),
          /Kursy narciarskie dla dzieci/i,
        ),
      ) ??
      "Oficjalna szkoła narciarska komunikuje program dla początkujących i kolejne poziomy rozwoju umiejętności.",
    lifts:
      summarizeSentence(
        `Na oficjalnej stronie stacji wymieniono ${joinReadableList(liftNames, 6)}.`,
        260,
      ) ?? null,
    parking: summarizeSentence(pickMetaOrSnippet(parking, [/parking/i]), 220) ?? null,
    gastronomy:
      summarizeSentence(
        `Oficjalna strona wymienia lokale gastronomiczne przy stacji: ${joinReadableList(gastronomyNames, 5)}.`,
        260,
      ) ?? null,
    skiSchool: skiSchoolSummary,
    rental:
      summarizeSentence(
        `Na miejscu działają ${joinReadableList(rentalNames, 3)}.`,
        220,
      ) ?? null,
    familyAttractions: familySummary,
    accommodationNearby:
      summarizeSentence(
        `Oficjalna strona poleca noclegi w pobliżu stoku, m.in. ${joinReadableList(accommodationNames, 6)}.`,
        260,
      ) ?? null,
  };

  const notes = [];

  if (!fields.parking) {
    notes.push("Brak jednoznacznej informacji o parkingu na oficjalnej stronie stacji. Pole pozostawiono do weryfikacji.");
  }

  return {
    fields,
    fieldSources: {
      level: [config.sources.familyAttractions],
      lifts: [config.sources.lifts],
      parking: [config.sources.parking],
      gastronomy: [config.sources.gastronomy],
      skiSchool: [config.sources.skiSchool],
      rental: [config.sources.rental],
      familyAttractions: [config.sources.familyAttractions],
      accommodationNearby: [config.sources.accommodationNearby],
      shortRecommendation: [
        config.sources.lifts,
        config.sources.skiSchool,
        config.sources.rental,
        config.sources.accommodationNearby,
      ],
    },
    notes,
  };
}

const parserBySlug = {
  "czarna-gora-resort": parseCzarnaGora,
  "zieleniec-sport-arena": parseZieleniec,
  "kotelnica-bialczanska": parseKotelnica,
  "male-ciche": parseMaleCiche,
};

function recommendationFromFields(resortName, fields) {
  const positives = compactList([
    fields.level ? "zakres tras" : "",
    fields.skiSchool ? "szkółkę" : "",
    fields.rental ? "wypożyczalnię" : "",
    fields.gastronomy ? "gastronomię" : "",
    fields.accommodationNearby ? "noclegi" : "",
  ]);

  if (!positives.length) {
    return `${resortName} ma aktywne oficjalne źródła, ale część pól nadal wymaga ręcznej weryfikacji redakcyjnej.`;
  }

  return `${resortName} to kierunek z oficjalnie komunikowaną infrastrukturą pod wyjazdy narciarskie: ${positives.join(", ")}.`;
}

export function buildShortRecommendation(resortName, fields) {
  return recommendationFromFields(resortName, fields);
}

export function parseResort(config, htmlByField) {
  const parser = parserBySlug[config.slug];

  if (!parser) {
    throw new Error(`missing_parser:${config.slug}`);
  }

  const parsed = parser(htmlByField, config);
  parsed.fields.shortRecommendation = buildShortRecommendation(config.name, parsed.fields);
  return parsed;
}
