import localMedia from "./local-media.json";

export { localMedia };

/** Explicit manifest keeps order independent of the host's public-file glob support. */
export function filmSheets(group: "about-sequence" | "products-sequence" | "distribution-sequence") {
  return Object.entries(localMedia)
    .filter(([key]) => key.startsWith(`${group}/sheet-`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, media]) => media.url);
}
