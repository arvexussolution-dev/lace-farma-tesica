import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { CtaBand, PageHero, Photo } from "@/components/subpage";
import { AboutScrollFilm } from "@/components/about-scroll-film";
import { contact, photos, testimonials } from "@/lib/lace-content";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/o-nama")({
  head: () =>
    pageHead(
      "O nama",
      "Porodična živinarska farma Laće iz Tešice kod Aleksinca — više od 20 godina iskustva u uzgoju živine.",
    ),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero
        eyebrow="PORODIČNA TRADICIJA"
        title="Dvadeset godina porodičnog iskustva u živinarstvu"
        intro="Živinarska farma Laće nastavlja porodično znanje i iskustvo u uzgoju živine koje traje više od 20 godina."
        photo={photos.farm.url}
        alt="Prilaz živinarskoj farmi Laće u Tešici kod Aleksinca"
      />

      <section className="section-space">
        <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow text-primary">KO SMO</p>
            <h2 className="section-title mt-5">Tradicija koja se razvija</h2>
          </div>
          <div>
            <p className="section-copy">
              Danas tu tradiciju razvijamo kroz veći kapacitet,{" "}
              <strong className="font-semibold text-primary">
                pažljivije organizovan proces, novu opremu
              </strong>{" "}
              i odgovoran odnos prema svakom kupcu. Iza proizvodnje stoji tim ljudi koji svakodnevno
              vodi računa o farmama, kvalitetu, pakovanju i isporuci.
            </p>
            <p className="section-copy mt-5">
              Za nas je važno da svaki kupac zna odakle proizvod dolazi i da može da računa na{" "}
              <strong className="font-semibold text-primary">stabilnu saradnju</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary">
        <div className="site-container grid gap-8 py-12 sm:grid-cols-3">
          <div>
            <p className="stat-number font-display font-semibold text-primary">50.000+</p>
            <p className="mt-2 text-xs text-muted-foreground">grla u proizvodnom sistemu</p>
          </div>
          <div>
            <p className="stat-number font-display font-semibold text-primary">20+</p>
            <p className="mt-2 text-xs text-muted-foreground">godina porodičnog iskustva</p>
          </div>
          <div>
            <p className="font-display text-2xl font-medium text-primary sm:text-3xl">Tešica</p>
            <p className="mt-2 text-xs text-muted-foreground">{contact.address}</p>
          </div>
        </div>
      </section>

      <AboutScrollFilm />

      <section className="section-space">
        <div className="site-container grid gap-4 sm:grid-cols-2">
          <div className="aspect-video min-w-0 overflow-hidden">
            <Photo src={photos.van.url} alt="Dvorište farme Laće sa kombijem za isporuku" />
          </div>
          <div className="aspect-video min-w-0 overflow-hidden">
            <Photo
              src={photos.silos.url}
              alt="Hangar i silosi za skladištenje hrane za živinu na farmi Laće"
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

      <CtaBand />
    </>
  );
}
