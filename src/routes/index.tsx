import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => pageHead("LAĆE · Konzumna jaja iz Tešice", "Farma LAĆE iz Tešice u Srbiji. Proizvodnja konzumnih jaja sa preko 50.000 kokošaka nosilja."),
  component: Index,
});

function Index() {
  return (
    <section className="site-container py-16 sm:py-22">
      <div className="flex items-center gap-3"><span className="size-1.5 rounded-full bg-primary" /><p className="eyebrow text-muted-foreground">FARMA LAĆE · TEŠICA, SRBIJA</p></div>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
        <div className="min-w-0"><h1 className="home-title font-display font-extrabold">LAĆE<span className="text-primary">.</span></h1><p className="mt-5 font-display text-2xl font-medium sm:text-3xl">Konzumna jaja.<br /><span className="text-muted-foreground">Iz Tešice, Srbija.</span></p></div>
        <div className="max-w-md pb-1 lg:justify-self-end"><p className="text-base leading-7 text-muted-foreground">Proizvodnja konzumnih jaja sa farme sa preko 50.000 kokošaka nosilja.</p><Button asChild variant="outline" className="mt-7 h-12 rounded-sm px-5"><Link to="/o-nama">Upoznajte farmu <ArrowUpRight /></Link></Button></div>
      </div>
      <div className="mt-14 flex items-center justify-between border-t border-border pt-5 text-[10px] text-muted-foreground"><span>TEŠICA · SRBIJA</span><span>PROIZVODNJA KONZUMNIH JAJA</span></div>
    </section>
  );
}
