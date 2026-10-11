import { GlitchText } from "@/components/glitch-text";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContentPage({ title, eyebrow, children, contact = false }: { title: string; eyebrow: string; children: React.ReactNode; contact?: boolean }) {
  return <section className="site-container page-intro"><p className="eyebrow mb-8 text-primary">{eyebrow}</p><h1 className="font-display text-5xl leading-tight font-medium sm:text-7xl">{title}</h1><div className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">{children}</div>{!contact && <Button asChild variant="link" className="mt-7 h-12 px-0"><Link to="/kontakt"><GlitchText intensity="cta">Poslovna saradnja</GlitchText> <ArrowUpRight /></Link></Button>}</section>;
}