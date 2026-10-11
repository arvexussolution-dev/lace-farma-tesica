import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { steps } from "@/lib/lace-content";
import { KeyFacts } from "@/components/key-facts";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger);

const phrases = [
  "prijem i uzgoj jednodnevnih pilića",
  "svakodnevnom brigom i nadzorom",
  "odvojeno od proizvodnih objekata",
  "pakuju i čuvaju u hladnjači",
  "Sopstveni vozni park",
];

/** Asimetrične pozicije: različita širina, pomak i preplitanje za svaki korak. */
const layouts = [
  "pt-layout-a",
  "pt-layout-b pt-reverse",
  "pt-layout-c",
  "pt-layout-d pt-reverse",
  "pt-layout-e",
];

export function ProductionTimeline() {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        gsap.fromTo(
          el.querySelector(".pt-line-fill"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 70%", end: "bottom 70%", scrub: 0.6 },
          },
        );
        el.querySelectorAll<HTMLElement>(".pt-media").forEach((m) => {
          const img = m.querySelector("img");
          gsap.fromTo(
            m,
            { clipPath: "inset(12% 6% 12% 6%)", y: 40, opacity: 0 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              opacity: 1,
              duration: 1.3,
              ease: "power3.out",
              scrollTrigger: { trigger: m, start: "top 82%", once: true },
            },
          );
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.06 },
              { scale: 1, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: m, start: "top 82%", once: true } },
            );
            gsap.fromTo(
              m.querySelector(".pt-parallax"),
              { yPercent: -3 },
              {
                yPercent: 3,
                ease: "none",
                scrollTrigger: { trigger: m, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          }
        });
        el.querySelectorAll<HTMLElement>(".pt-dot").forEach((d) =>
          gsap.fromTo(
            d,
            { scale: 0.4, opacity: 0.3 },
            { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: d, start: "top 70%", once: true } },
          ),
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="pt-timeline">
      <span aria-hidden className="pt-line">
        <span className="pt-line-fill" />
      </span>
      {steps.map((s, i) => (
        <li key={s.title} className={`pt-step ${layouts[i]}`}>
          <span aria-hidden className="pt-dot" />
          <figure className="pt-media" data-motion-off>
            <div className="pt-parallax">
              <img src={s.photo.url} alt={s.alt} loading="lazy" decoding="async" />
            </div>
          </figure>
          <div className="pt-copy" data-motion-group>
            <p className="font-display text-5xl text-primary md:text-6xl">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h2 data-motion="heading" className="mt-4 font-display text-3xl md:text-4xl">
              {s.title}
            </h2>
            <p data-motion="text" className="section-copy mt-4 max-w-md">
              <KeyFacts text={s.text} phrases={phrases} />
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
