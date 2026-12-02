import { describe, expect, it } from 'vitest';
import { scrollSequence } from '@/lib/scroll-sequence-assets';
import { localMedia } from '@/lib/local-media';

const assets = Object.fromEntries(Object.entries(localMedia).filter(([key]) =>
  key.startsWith('scroll-sequence/') && key.includes('-balanced-'),
));

describe('Scroll story asset budget', () => {
  it('keeps both delivery variants together around 4–5 MB instead of 20+ MB', () => {
    const bytes = Object.values(assets).reduce((sum, asset) => sum + asset.size, 0);
    expect(bytes).toBeGreaterThanOrEqual(4_000_000);
    expect(bytes).toBeLessThanOrEqual(5_100_000);
    expect(Object.keys(assets)).toHaveLength(52);
  });

  it('covers every story frame with small eight-frame sheets', () => {
    expect(scrollSequence.frameCount).toBe(202);
    expect(scrollSequence.framesPerSheet).toBe(8);
    expect(scrollSequence.sheetColumns * scrollSequence.sheetRows).toBe(8);
    expect(Math.ceil(scrollSequence.frameCount / scrollSequence.framesPerSheet)).toBe(26);
  });
});