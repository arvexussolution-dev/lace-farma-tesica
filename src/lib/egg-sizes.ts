export const eggSizes = [
  { size: "S", weight: "Manje od 53 g", min: 0, max: 53 },
  { size: "M", weight: "53–63 g", min: 53, max: 63 },
  { size: "L", weight: "63–73 g", min: 63, max: 73 },
  { size: "XL", weight: "73 g i više", min: 73, max: Infinity },
] as const;

export function eggSizeForWeight(grams: number) {
  if (!Number.isFinite(grams) || grams <= 0) return undefined;
  return eggSizes.find(({ min, max }) => grams >= min && grams < max)?.size;
}
