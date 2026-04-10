export function decodeHtmlEntities(input) {
  return input
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&oacute;/g, "ó")
    .replace(/&Oacute;/g, "Ó")
    .replace(/&aogon;/g, "ą")
    .replace(/&Aogon;/g, "Ą")
    .replace(/&cacute;/g, "ć")
    .replace(/&Cacute;/g, "Ć")
    .replace(/&eogon;/g, "ę")
    .replace(/&Eogon;/g, "Ę")
    .replace(/&lstrok;/g, "ł")
    .replace(/&Lstrok;/g, "Ł")
    .replace(/&nacute;/g, "ń")
    .replace(/&Nacute;/g, "Ń")
    .replace(/&sacute;/g, "ś")
    .replace(/&Sacute;/g, "Ś")
    .replace(/&zacute;/g, "ź")
    .replace(/&Zacute;/g, "Ź")
    .replace(/&zdot;/g, "ż")
    .replace(/&Zdot;/g, "Ż")
    .replace(/&#039;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/&ndash;/g, "-")
    .replace(/&mdash;/g, "-")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, codePoint) => String.fromCodePoint(Number(codePoint)));
}

export function stripHtml(html) {
  if (typeof html !== "string") {
    return "";
  }

  return decodeHtmlEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<\/li>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
}

export function extractTitle(html) {
  if (typeof html !== "string") {
    return null;
  }

  const match = html.match(/<title>([^<]+)<\/title>/i);
  return match ? decodeHtmlEntities(match[1].trim()) : null;
}

export function extractMetaDescription(html) {
  if (typeof html !== "string") {
    return null;
  }

  const match =
    html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i) ??
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);

  return match ? decodeHtmlEntities(match[1].trim()) : null;
}

export function extractOpenGraphDescription(html) {
  if (typeof html !== "string") {
    return null;
  }

  const match =
    html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i) ??
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:description["']/i);

  return match ? decodeHtmlEntities(match[1].trim()) : null;
}

export function extractHeadingTexts(html) {
  if (typeof html !== "string") {
    return [];
  }

  return [...html.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map((match) =>
    stripHtml(match[1]),
  );
}

export function findSnippet(text, patterns) {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);

  for (const sentence of sentences) {
    if (patterns.some((pattern) => pattern.test(sentence))) {
      return sentence;
    }
  }

  return null;
}

export function extractParagraphTexts(html) {
  if (typeof html !== "string") {
    return [];
  }

  return [...html.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => stripHtml(match[1]))
    .filter(Boolean);
}

export function extractListItemTexts(html) {
  if (typeof html !== "string") {
    return [];
  }

  return [...html.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((match) => stripHtml(match[1]))
    .filter(Boolean);
}

export function extractTableRowTexts(html) {
  if (typeof html !== "string") {
    return [];
  }

  return [...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
    .map((match) =>
      [...match[1].matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)]
        .map((cell) => stripHtml(cell[1]))
        .filter(Boolean),
    )
    .filter((row) => row.length > 0);
}

export function compactList(values) {
  return values.filter((value) => typeof value === "string" && value.trim().length > 0);
}
