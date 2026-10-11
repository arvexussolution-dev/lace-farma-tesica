/** Visibility follows page length rather than a fixed pixel threshold. */
export function showBackToTop(top: number, height: number, viewport: number) {
  const distance = height - viewport;
  return distance > 0 && top > distance / 3;
}
