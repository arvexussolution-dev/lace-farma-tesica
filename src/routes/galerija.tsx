import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CtaBand } from "@/components/subpage";
import { photos } from "@/lib/lace-content";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/galerija")({
  head: () => pageHead("Galerija", "Fotografije farme Laće u Tešici: pogon, sortiranje i pakovanje, hladnjača, silosi i vozni park."),
  component: Page,
});

const items = [
  { photo: photos.farm, group: "Farma", alt: "Prilaz živinarskoj farmi Laće u Tešici kod Aleksinca" },
  { photo: photos.sorting, group: "Pogon", alt: "Automatske linije za sortiranje jaja na farmi Laće" },
  { photo: photos.packing, group: "Pogon", alt: "Pakerica i transportne linije za jaja" },
  { photo: photos.cold, group: "Logistika", alt: "Hladnjača za čuvanje jaja pre isporuke" },
  { photo: photos.dispatch, group: "Logistika", alt: "Pakovanja svežih jaja spremna za otpremu" },
  { photo: photos.silos, group: "Farma", alt: "Silosi za hranu pored pogona farme Laće" },
  { photo: photos.van, group: "Logistika", alt: "Dvorište farme Laće sa kombijem za isporuku" },
  { photo: photos.forklift, group: "Farma", alt: "Viljuškar ispred hangara farme Laće" },
];
const filters = ["Sve", "Farma", "Pogon", "Logistika"];

function Page() {
  const [filter, setFilter] = useState("Sve");
  const [open, setOpen] = useState<number | null>(null);
  const shown = items.filter(i => filter === "Sve" || i.group === filter);
  const current = open === null ? undefined : shown[open];
  return <>
    <section className="site-container pt-20 pb-10 sm:pt-28">
      <div className="mb-7 flex items-center gap-3"><span className="h-px w-8 bg-primary" /><p className="eyebrow text-foreground">POGLED NA FARMU</p></div>
      <h1 className="font-display text-4xl font-medium sm:text-6xl">Galerija</h1>
      <p className="section-copy mt-6 max-w-xl">Farma, pogon za sortiranje i pakovanje, hladnjača i vozni park u Tešici.</p>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter fotografija">
        {filters.map(f => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`min-h-11 rounded-full border px-5 text-sm transition-colors ${filter === f ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-foreground"}`}>{f}</button>)}
      </div>
    </section>
    <section className="site-container pb-24"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {shown.map((item, i) => <button key={item.alt} type="button" onClick={() => setOpen(i)} className="group relative aspect-[4/3] min-w-0 overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-primary">
        <img src={item.photo.url} width={1366} height={768} alt={item.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute inset-x-0 bottom-0 bg-background/80 px-4 py-3 text-xs text-foreground"><span className="text-primary">{item.group}</span> · {item.alt}</span>
      </button>)}
    </div></section>
    <Dialog open={!!current} onOpenChange={o => !o && setOpen(null)}>
      <DialogContent className="max-w-5xl border-border bg-background p-2 sm:p-3">
        <DialogTitle className="sr-only">{current?.alt}</DialogTitle>
        <DialogDescription className="sr-only">Uvećan prikaz fotografije</DialogDescription>
        {current && <><img src={current.photo.url} alt={current.alt} className="max-h-[80vh] w-full object-contain" /><p className="px-2 py-2 text-sm text-muted-foreground">{current.alt}</p></>}
      </DialogContent>
    </Dialog>
    <CtaBand />
  </>;
}
