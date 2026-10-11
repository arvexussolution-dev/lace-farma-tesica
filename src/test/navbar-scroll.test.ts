import { describe, expect, it } from "vitest";
import { navbarVisible } from "@/lib/navbar-scroll";

describe("navigation scroll behavior", () => {
  it("stays visible while scrolling down", () => {
    expect(
      navbarVisible({ homepage: false, position: 400, menuOpen: false, focused: false }),
    ).toBe(true);
    expect(
      navbarVisible({ homepage: true, position: 900, menuOpen: false, focused: false }),
    ).toBe(true);
  });
  it("stays visible while scrolling back up", () => {
    expect(
      navbarVisible({ homepage: false, position: 60, menuOpen: false, focused: false }),
    ).toBe(true);
    expect(
      navbarVisible({ homepage: true, position: 120, menuOpen: false, focused: false }),
    ).toBe(true);
  });
  it("keeps an open menu visible", () => {
    expect(
      navbarVisible({ homepage: true, position: 0, menuOpen: true, focused: false }),
    ).toBe(true);
  });
  it("keeps keyboard focus visible", () => {
    expect(
      navbarVisible({ homepage: true, position: 0, menuOpen: false, focused: true }),
    ).toBe(true);
  });
  it("preserves homepage hiding at the beginning", () => {
    expect(
      navbarVisible({ homepage: true, position: 0, menuOpen: false, focused: false }),
    ).toBe(false);
    expect(
      navbarVisible({ homepage: true, position: 24, menuOpen: false, focused: false }),
    ).toBe(false);
  });
  it("shows the bar past the homepage threshold", () => {
    expect(
      navbarVisible({ homepage: true, position: 25, menuOpen: false, focused: false }),
    ).toBe(true);
  });
});
