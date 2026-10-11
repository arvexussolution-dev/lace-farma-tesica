import { GlitchText } from "@/components/glitch-text";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KeyFacts } from "@/components/key-facts";
import { contact } from "@/lib/lace-content";

export function Photo({
  src,
  alt,
  className = "",
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={src}
      width={1366}
      height={768}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  photo,
  alt,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  photo: string;
  alt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10">
        <Photo src={photo} alt={alt} eager />
        <div className="subpage-veil absolute inset-0" />
      </div>
      <div className="site-container py-24 sm:py-32">
        <div className="mb-7 flex items-center gap-3">
          <span className="h-px w-8 bg-primary" />
          <p className="eyebrow text-foreground">{eyebrow}</p>
        </div>
        <h1 className="max-w-3xl font-display text-4xl leading-tight font-medium sm:text-6xl">
          {title}
        </h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
          <KeyFacts
            text={intro}
            phrases={[
              "više od 20 godina",
              "od Novog Sada, preko centralne Srbije, do Vranja",
              "prijemom jednodnevnih pilića",
              "Pakovanja i raspoložive količine",
            ]}
          />
        </p>
      </div>
    </section>
  );
}

export function CtaBand({
  title = "Zatražite ponudu za redovnu isporuku",
  text = "Bilo da vam je potrebna redovna isporuka, veća količina ili više informacija o saradnji — javite nam se i dogovorićemo detalje.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="section-space border-t border-border bg-secondary">
      <div className="site-container grid items-end gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="eyebrow text-primary">SARADNJA</p>
          <h2 className="section-title mt-5">{title}</h2>
          <p className="section-copy mt-5 max-w-xl">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Button asChild className="glitch-cta h-auto min-h-12 whitespace-normal">
            <Link to="/kontakt">
              <GlitchText intensity="cta">Zatražite ponudu</GlitchText> <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-auto min-h-12">
            <a href={contact.tel}>
              <Phone /> Pozovite: {contact.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
