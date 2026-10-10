export const navigation = [
  { to: "/", label: "Početna" },
  { to: "/o-nama", label: "O nama" },
  { to: "/proizvodnja", label: "Proizvodnja" },
  { to: "/proizvodi", label: "Proizvodi" },
  { to: "/distribucija", label: "Distribucija" },
  { to: "/galerija", label: "Galerija" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function pageHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — Farma LAĆE` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — Farma LAĆE` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}