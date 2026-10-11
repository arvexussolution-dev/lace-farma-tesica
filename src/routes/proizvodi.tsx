import { createFileRoute } from "@tanstack/react-router";
import { Package, Snowflake, Store } from "lucide-react";
import { CtaBand, PageHero, Photo } from "@/components/subpage";
import { photos } from "@/lib/lace-content";
import { pageHead } from "@/lib/site";
import { ProductsScrollFilm } from "@/components/products-scroll-film";
import { KeyFacts } from "@/components/key-facts";

export const Route = createFileRoute("/proizvodi")({
  head: () =>
    pageHead(
      "Proizvodi",
      "Sveža konzumna jaja farme Laće za veleprodaju i maloprodaju. Pakovanja i količine prema potrebama kupca.",
    ),
  component: Page,
});

const offers = [
  {
    icon: Package,
    title: "Veleprodaja",
    text: "Za poslovne kupce dogovaramo kontinuiranu isporuku prema potrebama i lokaciji, uz količine i dinamiku po dogovoru.",
  },
  {
    icon: Store,
    title: "Maloprodaja",
    text: "Pozovite nas ili pošaljite upit putem forme. Nakon toga dogovaramo količine, pakovanje i dinamiku isporuke.",
  },
  {
    icon: Snowflake,
    title: "Čuvanje do isporuke",
    text: "Nakon pakovanja jaja se čuvaju u hladnjači i pripremaju za otpremu, uz internu proveru pre isporuke.",
  },
];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="SVEŽA JAJA"
        title="Sveža jaja iz pažljivo vođene proizvodnje"
        intro="Pakovanja i raspoložive količine definišu se prema aktuelnoj ponudi i potrebama kupca."
        photo={photos.packing.url}
        alt="Pakerica i transportne linije za jaja na farmi Laće"
      />
      <section className="section-space">
        <div className="site-container grid gap-8 md:grid-cols-3">
          {offers.map(({ icon: Icon, title, text }) => (
            <article key={title} className="border-t border-border pt-8">
              <Icon className="mb-8 size-8 text-primary" strokeWidth={1.3} />
              <h2 data-motion="heading" className="font-display text-2xl">
                {title}
              </h2>
              <p className="section-copy mt-4 text-sm">
                <KeyFacts
                  text={text}
                  phrases={[
                    "kontinuiranu isporuku",
                    "količine, pakovanje i dinamiku isporuke",
                    "čuvaju u hladnjači",
                  ]}
                />
              </p>
            </article>
          ))}
        </div>
      </section>
      <ProductsScrollFilm />
      <section className="section-space">
        <div className="site-container grid items-center gap-10 lg:grid-cols-2">
          <div className="aspect-video min-w-0 overflow-hidden">
            <Photo
              src={photos.dispatch.url}
              alt="Pakovanja svežih jaja spremna za otpremu na farmi Laće"
            />
          </div>
          <div>
            <p className="eyebrow text-primary">KAKO NARUČITI</p>
            <h2 className="section-title mt-5">Pozovite nas ili pošaljite upit</h2>
            <p className="section-copy mt-5">
              Nakon toga dogovaramo količine, pakovanje i dinamiku isporuke.{" "}
              <strong className="font-semibold text-primary">
                Tačan pregled pakovanja dobijate uz ponudu.
              </strong>
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
