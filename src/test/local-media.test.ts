import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { filmSheets, localMedia } from "@/lib/local-media";
import { desktopScrollSheets, mobileScrollSheets } from "@/lib/scroll-sequence-assets";

describe("Independent public media", () => {
  it("keeps all 119 used media originals byte-for-byte in public", () => {
    expect(Object.keys(localMedia)).toHaveLength(119);
    for (const media of Object.values(localMedia)) {
      expect(media.url.startsWith("/media/")).toBe(true);
      const bytes = readFileSync(resolve("public", media.url.slice(1)));
      expect(bytes.byteLength).toBe(media.size);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(media.sha256);
    }
  });

  it("retains both 26-sheet homepage variants and ordered subpage sequences", () => {
    expect(desktopScrollSheets).toHaveLength(26);
    expect(mobileScrollSheets).toHaveLength(26);
    for (const [group, count] of [
      ["about-sequence", 13],
      ["products-sequence", 25],
      ["distribution-sequence", 13],
    ] as const) {
      const expected = Object.entries(localMedia)
        .filter(([key]) => key.startsWith(`${group}/sheet-`))
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([, media]) => media.url);
      expect(filmSheets(group)).toHaveLength(count);
      expect(filmSheets(group)).toEqual(expected);
    }
    for (const url of [...desktopScrollSheets, ...mobileScrollSheets]) {
      expect(url.startsWith("/media/scroll-sequence/")).toBe(true);
    }
  });

  it("has no runtime asset-pointer imports or Lovable media URLs", () => {
    for (const dir of ["src/components", "src/lib", "src/routes"]) {
      for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
        if (!entry.isFile() || !/\.(tsx?|css)$/.test(entry.name)) continue;
        const source = readFileSync(resolve(entry.parentPath, entry.name), "utf8");
        expect(source, entry.name).not.toContain(".asset.json");
        expect(source, entry.name).not.toContain("/__l5e/assets-v1/");
      }
    }
  });

  it("serves all nine original font weights locally", () => {
    const css = readFileSync("src/lib/local-fonts.css", "utf8");
    const urls = [...css.matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]);
    expect(urls).toHaveLength(9);
    for (const url of urls) {
      if (!url) throw new Error("Missing font URL");
      expect(url.startsWith("/media/fonts/")).toBe(true);
      const bytes = readFileSync(resolve("public", url.slice(1)));
      expect(bytes.subarray(0, 4).toString("hex")).toBe("00010000");
      const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
      expect(url).toContain(hash);
    }
  });
});