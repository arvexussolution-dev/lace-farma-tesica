export type NavbarScrollState = {
  position: number;
  anchor: number;
  direction: number;
  hidden: boolean;
};

export function updateNavbarScroll(state: NavbarScrollState, position: number): NavbarScrollState {
  const y = Math.max(0, position);
  if (y <= 24) return { position: y, anchor: y, direction: 0, hidden: false };
  const direction = Math.sign(y - state.position);
  if (!direction) return state;
  const anchor = direction === state.direction ? state.anchor : state.position;
  const distance = Math.abs(y - anchor);
  const threshold = direction > 0 ? 16 : 12;
  return {
    position: y,
    anchor,
    direction,
    hidden: distance >= threshold ? direction > 0 : state.hidden,
  };
}

export function navbarVisible({
  homepage,
  position,
  hidden,
  menuOpen,
  focused,
}: {
  homepage: boolean;
  position: number;
  hidden: boolean;
  menuOpen: boolean;
  focused: boolean;
}) {
  if (menuOpen || focused) return true;
  if (homepage && position <= 24) return false;
  return !hidden;
}
