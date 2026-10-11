import { GlitchText } from "@/components/glitch-text";
import { useState } from "react";
import { ArrowUpRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { contact, photos, testimonials, faqs } from "@/lib/lace-content";
import { ContactSection } from "./contact-section";
import { DistributionMap } from "./distribution-map";
import { CinematicScrollStory } from "./cinematic-scroll-story";
import { CoverflowGallery } from "./coverflow-gallery";

function FarmPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img
      src={src}
      width={1366}
      height={768}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
export function Homepage() {
  const [city, setCity] = useState("");
  return (
    <>
      <CinematicScrollStory />
      <section className="section-space border-y border-border bg-secondary">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-primary">NOVI SAD → VRANJE</p>
            <h2 className="section-title mt-5">
              Isporuka jaja
              <br />
              širom Srbije
            </h2>
            <p className="section-copy mt-6">
              Iz <strong className="font-semibold text-primary">Tešice, u blizini Aleksinca</strong>
              , organizujemo isporuke na široj teritoriji Srbije —{" "}
              <strong className="font-semibold text-primary">
                od Novog Sada, preko centralne Srbije, do Vranja
              </strong>{" "}
              i juga zemlje.
            </p>
            <p className="section-copy mt-5">
              Za redovne kupce i veće količine dogovaramo dinamiku isporuke prema realnim potrebama
              i lokaciji.
            </p>
            <Button
              asChild
              variant="outline"
              className="glitch-cta mt-8 h-auto min-h-12 whitespace-normal text-left"
            >
              <a href="#upit">
                <GlitchText intensity="cta" className="whitespace-normal">
                  Proverite isporuku za vašu lokaciju
                </GlitchText>
                <ArrowUpRight />
              </a>
            </Button>
          </div>
          <DistributionMap selected={city} onSelect={setCity} />
        </div>
      </section>
      <CoverflowGallery />
      <section className="section-space tradition-section" data-motion-group>
        <div className="site-container">
          <div className="flex items-center gap-4">
            <p className="eyebrow text-primary" data-motion="eyebrow">
              PORODIČNA TRADICIJA
            </p>
            <span data-motion-line className="h-px w-16 bg-primary" />
          </div>
          <div className="tradition-grid mt-10">
            <div className="tradition-stat" data-motion="counter">
              <p className="tradition-number" aria-label="20+ godina iskustva">
                <span aria-hidden="true">
                  <span data-counter-value="20">20</span>
                  <span data-counter-suffix className="text-primary">
                    +
                  </span>
                </span>
              </p>
              <p className="eyebrow mt-3 text-muted-foreground" data-motion-off>
                GODINA ISKUSTVA
              </p>
            </div>
            <div>
              <h2 className="section-title tradition-title">
                Porodično iskustvo. Savremena proizvodnja.
              </h2>
              <p className="section-copy mt-7" data-motion="text">
                <strong className="font-semibold text-primary">
                  Više od dve decenije porodičnog znanja i iskustva
                </strong>{" "}
                u živinarstvu danas povezujemo sa savremenijom opremom i pažljivo organizovanom
                proizvodnjom.
              </p>
              <p className="section-copy mt-5" data-motion="text">
                Od svakodnevnog rada na farmi, preko pakovanja, do isporuke, pažnju posvećujemo
                svakom koraku. Važno nam je da kupci znaju odakle proizvodi dolaze i da mogu da
                računaju na{" "}
                <strong className="font-semibold text-primary">stabilnu saradnju</strong>.
              </p>
            </div>
          </div>
          <div
            className="farm-photo-blend mt-12 aspect-video overflow-hidden sm:aspect-[2.4/1]"
            data-motion="image"
          >
            <FarmPhoto
              src={photos.farm.url}
              alt="Prilaz živinarskoj farmi Laće u Tešici kod Aleksinca"
            />
          </div>
        </div>
      </section>
      <section className="section-space border-t border-border">
        <div className="site-container">
          <p className="eyebrow text-primary">REČI NAŠIH KUPACA</p>
          <h2 className="section-title mt-5">Šta kažu naši kupci</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {testimonials.map(([name, text]) => (
              <figure className="flex flex-col border-t border-border pt-7" key={name}>
                <Quote className="mb-7 size-7 text-primary" strokeWidth={1.2} />
                <blockquote className="font-display text-xl leading-8">„{text}“</blockquote>
                <figcaption className="mt-auto pt-8 text-xs text-muted-foreground">
                  — {name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space border-t border-border">
        <div className="site-container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow text-primary">PITANJA I ODGOVORI</p>
            <h2 className="section-title mt-5">
              Česta pitanja
              <br />o isporuci i saradnji
            </h2>
          </div>
          <Accordion type="single" collapsible>
            {faqs.map(([q, a], i) => (
              <AccordionItem value={`faq-${i}`} key={q}>
                <AccordionTrigger className="gap-6 py-6 font-display text-base hover:no-underline">
                  {q}
                </AccordionTrigger>
                <AccordionContent className="leading-7 text-muted-foreground">
                  {a.includes(contact.phone) ? (
                    <>
                      {a.split(contact.phone)[0]}
                      <a href={contact.tel} className="text-primary">
                        {contact.phone}
                      </a>
                      {a.split(contact.phone)[1]}
                    </>
                  ) : (
                    a
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
      <ContactSection location={city} />
    </>
  );
}
