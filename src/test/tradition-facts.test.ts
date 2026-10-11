import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
const src = readFileSync('src/components/homepage.tsx', 'utf8');
describe('Porodična tradicija', () => {
  it('brojač se završava na tačnoj vrednosti 20 sa znakom +', () => {
    expect(src).toContain('data-counter-value="20">20<');
    expect(src).toContain('aria-label="20+ godina iskustva"');
  });
});
