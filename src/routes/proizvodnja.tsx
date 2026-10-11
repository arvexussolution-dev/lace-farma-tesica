import { createFileRoute } from "@tanstack/react-router";
import { Leaf, ShieldCheck, Sun } from "lucide-react";
import { CtaBand, PageHero, Photo } from "@/components/subpage";
import { photos, qualities, steps } from "@/lib/lace-content";
import { KeyFacts } from "@/components/key-facts";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/proizvodnja")({
  head: () =>
    pageHead(
      "Proizvodnja",
      "Kako nastaje jaje na farmi Laće u Tešici: prijem i uzgoj, nega koka nosilja, ishrana, pakovanje, hladnjača i isporuka.",
    ),
  component: Page,
});

const icons = [ShieldCheck, Leaf, Sun];

function Page() {
  return (
    <>
      <PageHero
        eyebrow="OD PILIĆA DO ISPORUKE"
        title="Kako nastaje jaje sa naše farme"
        intro="Za nas proizvodnja jaja ne počinje pakovanjem. Počinje prijemom jednodnevnih pilića, nastavlja se kroz svakodnevnu negu i ishranu, a završava se tek kada jaja bezbedno stignu do kupca."
        photo={photos.sorting.url}
        alt="Automatske linije za sortiranje i pakovanje jaja na farmi Laće"
      />
      <section className="section-space">
        <div className="site-container">
          <ol className="grid gap-16">
            {steps.map((s, i) => (
              <li key={s.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                <div
                  className={`aspect-video min-w-0 overflow-hidden ${i % 2 ? "md:order-2" : ""}`}
                >
                  <Photo src={s.photo.url} alt={s.alt} />
                </div>
                <div>
                  <p className="font-display text-5xl text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 data-motion="heading" className="mt-4 font-display text-3xl">
                    {s.title}
                  </h2>
                  <p className="section-copy mt-4 max-w-lg">
                    <KeyFacts
                      text={s.text}
                      phrases={[
                        "prijem i uzgoj jednodnevnih pilića",
                        "svakodnevnom brigom i nadzorom",
                        "odvojeno od proizvodnih objekata",
                        "pakuju i čuvaju u hladnjači",
                        "Sopstveni vozni park",
                      ]}
                    />
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-16 border-t border-border pt-8 font-display text-xl">
            Pet faza, jedan odgovoran tim. Zato u svakom trenutku znamo gde je koja isporuka.
          </p>
        </div>
      </section>
      <section className="section-space border-y border-border bg-secondary">
        <div className="site-container">
          <p className="eyebrow text-primary">SVAKODNEVNA BRIGA</p>
          <h2 className="section-title mt-5">Zašto se kvalitet vidi u sistemu rada</h2>
          <p className="section-copy mt-5 max-w-2xl">
            Dobar proizvod dolazi iz dobrog sistema. Na farmama u Tešici posebnu pažnju posvećujemo
            higijeni, redovnom održavanju prostora, kvalitetnoj ishrani i svakodnevnoj nezi grla.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {qualities.map(([t, x], i) => {
              const Icon = icons[i] ?? ShieldCheck;
              return (
                <article key={t} className="border-t border-border pt-8">
                  <Icon className="mb-8 size-8 text-primary" strokeWidth={1.3} />
                  <h3 data-motion="subheading" className="font-display text-xl">
                    {t}
                  </h3>
                  <p className="section-copy mt-4 text-sm">
                    <KeyFacts
                      text={x}
                      phrases={[
                        "Redovno čišćenje i održavanje objekata",
                        "namenskim prostorima",
                        "solarnim panelima",
                      ]}
                    />
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
