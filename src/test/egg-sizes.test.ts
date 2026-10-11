import { describe, expect, it } from "vitest";
import { eggSizeForWeight } from "../lib/egg-sizes";

describe("Potvrđene težinske klase jaja", () => {
  it("S je manje od 53 g", () => {
    expect(eggSizeForWeight(52.99)).toBe("S");
    expect(eggSizeForWeight(53)).not.toBe("S");
  });
  it("M počinje na 53 g i završava pre 63 g", () => {
    expect(eggSizeForWeight(53)).toBe("M");
    expect(eggSizeForWeight(62.99)).toBe("M");
    expect(eggSizeForWeight(63)).not.toBe("M");
  });
  it("L počinje na 63 g i završava pre 73 g", () => {
    expect(eggSizeForWeight(63)).toBe("L");
    expect(eggSizeForWeight(72.99)).toBe("L");
    expect(eggSizeForWeight(73)).not.toBe("L");
  });
  it("XL je 73 g i više", () => {
    expect(eggSizeForWeight(73)).toBe("XL");
    expect(eggSizeForWeight(90)).toBe("XL");
  });
});
