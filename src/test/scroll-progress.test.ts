import { describe, expect, it } from "vitest";
import { showBackToTop } from "../lib/scroll-progress";

describe("Povratak na vrh posle trećine stranice", () => {
  it("prati tačno jednu trećinu dostupnog skrola i novu dužinu stranice", () => {
    expect(showBackToTop(750, 4000, 1000)).toBe(false);
    expect(showBackToTop(1000, 4000, 1000)).toBe(false);
    expect(showBackToTop(1200, 4000, 1000)).toBe(true);
    expect(showBackToTop(1200, 7000, 1000)).toBe(false);
    expect(showBackToTop(0, 800, 1000)).toBe(false);
  });
});
