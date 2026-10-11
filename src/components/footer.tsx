import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";
import { contact } from "@/lib/lace-content";
import { navigation } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="site-container">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-5 border-b border-border py-12 sm:gap-12 sm:py-16">
          <div className="min-w-0"><p className="eyebrow mb-5 text-primary">ZA POSLOVNE PARTNERE</p><h2 className="font-display text-3xl leading-[1.2] font-medium sm:text-5xl">Dobra saradnja.<br /><span className="text-muted-foreground">Zajednički rast.</span></h2></div>
          <Button asChild variant="outline" size="icon" className="size-16 shrink-0 rounded-full border-primary bg-transparent text-primary hover:bg-primary hover:text-primary-foreground sm:size-24" title="B2B upit"><Link to="/kontakt" aria-label="B2B upit za poslovnu saradnju"><ArrowUpRight className="size-7 sm:size-9" /></Link></Button>
        </div>
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-20 lg:py-16">
          <div><BrandLogo className="mb-6 size-24" /><p className="eyebrow text-muted-foreground">NAŠA LOKACIJA</p><p className="mt-5 font-display text-2xl">Iz Tešice.<br />Sa našeg imanja.</p><p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="size-4 text-primary" />Tešica, Srbija</p><p className="mt-3 max-w-72 text-sm leading-6 text-muted-foreground">{contact.address}</p></div>
          <div><p className="eyebrow text-muted-foreground">ISTRAŽITE LAĆE</p><nav aria-label="Brzi linkovi" className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">{navigation.map((item) => <Link key={item.to} to={item.to} className="w-fit text-sm text-foreground/85 transition-colors hover:text-primary">{item.label}</Link>)}</nav></div>
          <div><p className="eyebrow text-muted-foreground">VELEPRODAJA</p><p className="mt-5 max-w-64 text-sm leading-7 text-foreground/85">Za razgovor o proizvodima i poslovnoj saradnji.</p><Link to="/kontakt" className="mt-5 inline-flex items-center gap-3 text-sm text-primary transition-colors hover:text-foreground">Kontakt za saradnju <ArrowUpRight className="size-4" /></Link><a href={contact.tel} className="mt-5 block font-display text-xl">{contact.phone}</a><a href={`mailto:${contact.email}`} className="mt-3 block break-all text-sm text-muted-foreground">{contact.email}</a></div>
        </div>
        <div className="footer-wordmark select-none border-b border-border" aria-label="LAĆE">LAĆE<span className="text-primary">.</span></div>
        <div className="grid gap-4 py-6 text-[11px] leading-5 text-muted-foreground sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"><p>Farma LAĆE · Tešica, Srbija · Proizvodnja konzumnih jaja.</p><div className="flex flex-wrap items-center gap-6"><Link to="/politika-privatnosti" className="hover:text-primary">Politika privatnosti</Link><p>© {new Date().getUTCFullYear()} LAĆE</p><a href="https://www.arvexussolution.dev" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">Made by: <span className="font-medium text-primary">ARVEXUS Solution</span></a></div></div>
      </div>
    </footer>
  );
}