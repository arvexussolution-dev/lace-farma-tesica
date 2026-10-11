import { describe, expect, it } from "vitest";
import { navbarVisible, updateNavbarScroll } from "@/lib/navbar-scroll";

const initial = { position: 0, anchor: 0, direction: 0, hidden: false };

describe("navigation scroll behavior", () => {
  it("hides on deliberate downward scroll", () => {
    expect(updateNavbarScroll(initial, 100).hidden).toBe(true);
  });
  it("reappears after a short upward scroll", () => {
    const down = updateNavbarScroll(initial, 100);
    expect(updateNavbarScroll(down, 86).hidden).toBe(false);
  });
  it("does not flicker on tiny direction changes", () => {
    const down = updateNavbarScroll(initial, 100);
    expect(updateNavbarScroll(down, 98).hidden).toBe(true);
  });
  it("keeps an open menu visible", () => {
    expect(
      navbarVisible({
        homepage: false,
        position: 400,
        hidden: true,
        menuOpen: true,
        focused: false,
      }),
    ).toBe(true);
  });
  it("keeps keyboard focus visible", () => {
    expect(
      navbarVisible({
        homepage: false,
        position: 400,
        hidden: true,
        menuOpen: false,
        focused: true,
      }),
    ).toBe(true);
  });
  it("preserves homepage hiding at the beginning", () => {
    expect(
      navbarVisible({
        homepage: true,
        position: 0,
        hidden: false,
        menuOpen: false,
        focused: false,
      }),
    ).toBe(false);
  });
});
