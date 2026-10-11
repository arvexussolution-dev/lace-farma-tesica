import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Truck } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { DistributionMap } from "@/components/distribution-map";
import { PageHero, Photo } from "@/components/subpage";
import { photos } from "@/lib/lace-content";
import { pageHead } from "@/lib/site";
import { DistributionScrollFilm } from "@/components/distribution-scroll-film";

export const Route = createFileRoute("/distribucija")({
  head: () =>
    pageHead(
      "Distribucija",
      "Isporuka jaja širom Srbije iz Tešice — od Novog Sada do Vranja, sopstvenim voznim parkom farme Laće.",
    ),
  component: Page,
});

function Page() {
  const [city, setCity] = useState("");
  return (
    <>
      <PageHero
        eyebrow="NOVI SAD → VRANJE"
        title="Isporuka jaja širom Srbije"
        intro="Iz Tešice, u blizini Aleksinca, organizujemo isporuke na široj teritoriji Srbije — od Novog Sada, preko centralne Srbije, do Vranja i juga zemlje."
        photo={photos.van.url}
        alt="Kombi Laće spreman za otpremu u dvorištu farme u Tešici"
      />
      <section className="section-space">
        <div className="site-container grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow text-primary">GDE ISPORUČUJEMO</p>
            <h2 className="section-title mt-5">Proverite isporuku za vašu lokaciju</h2>
            <p className="section-copy mt-6">
              Za redovne kupce i veće količine dogovaramo dinamiku isporuke prema realnim potrebama
              i lokaciji. Izaberite grad i on će biti upisan u upit.
            </p>
          </div>
          <DistributionMap selected={city} onSelect={setCity} />
        </div>
      </section>
      <section className="section-space border-y border-border bg-secondary">
        <div className="site-container">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <Truck className="mb-6 size-7 text-primary" strokeWidth={1.4} />
              <h2 className="section-title">Od hladnjače do vašeg magacina</h2>
              <p className="section-copy mt-5">
                Nakon pakovanja jaja se{" "}
                <strong className="font-semibold text-primary">čuvaju u hladnjači</strong> i
                pripremaju za otpremu. Pre svake isporuke sprovodimo{" "}
                <strong className="font-semibold text-primary">
                  internu proveru spremnosti proizvoda za transport
                </strong>
                .
              </p>
              <p className="section-copy mt-4">
                Za distribuciju koristimo{" "}
                <strong className="font-semibold text-primary">
                  sopstveni vozni park — kombije i kamione
                </strong>{" "}
                — što nam omogućava bolju organizaciju ruta i veću pouzdanost u dogovorenim
                rokovima.
              </p>
            </div>
            <div className="aspect-video min-w-0 overflow-hidden">
              <Photo src={photos.cold.url} alt="Hladnjača za čuvanje jaja pre isporuke" />
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="aspect-video min-w-0 overflow-hidden">
              <Photo src={photos.dispatch.url} alt="Pakovanja svežih jaja spremna za otpremu" />
            </div>
            <div className="aspect-video min-w-0 overflow-hidden">
              <Photo src={photos.forklift.url} alt="Viljuškar ispred hangara farme Laće u Tešici" />
            </div>
          </div>
        </div>
      </section>
      <DistributionScrollFilm />
      <ContactSection location={city} />
    </>
  );
}
