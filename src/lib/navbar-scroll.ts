export type NavbarScrollState = {
  position: number;
  menuOpen: boolean;
  focused: boolean;
};

export function navbarVisible({
  homepage,
  position,
  menuOpen,
  focused,
}: NavbarScrollState & { homepage: boolean }) {
  if (menuOpen || focused) return true;
  if (homepage && position <= 24) return false;
  return true;
}
