import { useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

/**
 * Jedinstven sistem animacija tipografije i fotografija.
 * Varijante (data-motion): hero | heading | subheading | eyebrow | text | image | counter.
 * Automatski: h1 → hero, .section-title → heading, .eyebrow → eyebrow, prvi .section-copy u sekciji → text.
 * [data-motion-group] pokreće svoje elemente kao jednu sinhronizovanu sekvencu.
 */
const EXCLUDE = ".cinematic-story, .coverflow-stage .gallery-chapter, header, footer, [role=dialog], [data-motion-off]";

type Variant = "hero" | "heading" | "subheading" | "eyebrow" | "text" | "image" | "counter";

function variantOf(el: HTMLElement): Variant | null {
  const v = el.dataset['motion'] as Variant | undefined;
  if (v) return v;
  if (el.tagName === "H1") return "hero";
  if (el.classList.contains("section-title")) return "heading";
  if (el.classList.contains("eyebrow")) return "eyebrow";
  if (el.classList.contains("section-copy")) return "text";
  return null;
}

let hydrated = false;
/** Prvi prolaz čeka da se završi hidratacija (lenje rute), kasnije navigacije kreću odmah. */
const afterHydration = () => hydrated ? Promise.resolve() : new Promise<void>((r) => {
  const done = () => setTimeout(() => { hydrated = true; r(); }, 250);
  if (document.readyState === "complete") done(); else window.addEventListener("load", done, { once: true });
});
const fontsReady = () =>
  Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 1500))]);

/** Builds the animation for one element; returns a function that plays it into a timeline. */
function build(el: HTMLElement, variant: Variant, cleanups: (() => void)[]) {
  let done = false;
  const reveal = () => { el.removeAttribute("data-motion-pending"); };
  const splitAnim = (opts: { type: string; mask: "lines" | "chars"; target: "lines" | "chars"; vars: gsap.TweenVars }) =>
    (tl: gsap.core.Timeline, at?: gsap.Position) => {
      let first = true;
      const split = SplitText.create(el, {
        type: opts.type, mask: opts.mask, autoSplit: true, linesClass: "motion-line", aria: "auto",
        onSplit(self) {
          reveal();
          const targets = opts.target === "lines" ? self.lines : self.chars;
          if (done || !first) return; // resize posle animacije: bez ponavljanja
          first = false;
          const tw = gsap.from(targets, { ...opts.vars, paused: true, onComplete: () => { done = true; } });
          tl.add(tw.play(), at);
          return tw;
        },
      });
      cleanups.push(() => split.revert());
    };

  switch (variant) {
    case "hero":
      return splitAnim({ type: "lines,words,chars", mask: "lines", target: "chars", vars: { yPercent: 110, rotationX: -35, opacity: 0, duration: 0.95, ease: "expo.out", stagger: 0.022, transformOrigin: "50% 100%" } });
    case "heading":
      return splitAnim({ type: "lines", mask: "lines", target: "lines", vars: { yPercent: 100, duration: 0.8, ease: "power3.out", stagger: 0.12 } });
    case "text":
      return splitAnim({ type: "lines", mask: "lines", target: "lines", vars: { yPercent: 60, opacity: 0, duration: 0.7, ease: "power2.out", stagger: 0.08 } });
    case "subheading":
      return (tl: gsap.core.Timeline, at?: gsap.Position) => { reveal(); tl.from(el, { y: 16, opacity: 0, duration: 0.6, ease: "power2.out" }, at); };
    case "eyebrow":
      return (tl: gsap.core.Timeline, at?: gsap.Position) => {
        reveal();
        tl.from(el, { x: -14, opacity: 0, duration: 0.6, ease: "power2.out" }, at);
        const line = el.parentElement?.querySelector<HTMLElement>("[data-motion-line]");
        if (line) tl.from(line, { scaleX: 0, transformOrigin: "left center", duration: 0.7, ease: "power3.inOut" }, "<");
      };
    case "image":
      return (tl: gsap.core.Timeline, at?: gsap.Position) => {
        reveal();
        const img = el.querySelector("img");
        tl.fromTo(el, { clipPath: "inset(12% 6% 12% 6%)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.2, ease: "power3.out", clearProps: "clipPath" }, at);
        if (img) {
          tl.fromTo(img, { scale: 1.06 }, { scale: 1, duration: 1.4, ease: "power3.out" }, "<");
          const st = gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: "none", immediateRender: false, scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 } });
          cleanups.push(() => st.scrollTrigger?.kill());
        }
      };
    case "counter":
      return (tl: gsap.core.Timeline, at?: gsap.Position) => {
        reveal();
        const num = el.querySelector<HTMLElement>("[data-counter-value]");
        const plus = el.querySelector<HTMLElement>("[data-counter-suffix]");
        if (!num) return;
        const end = Number(num.dataset['counterValue']);
        const state = { v: 0 };
        tl.to(state, { v: end, duration: 1.1, ease: "power2.out", onUpdate: () => { num.textContent = String(Math.round(state.v)); }, onStart: () => { num.textContent = "0"; } }, at);
        if (plus) tl.from(plus, { opacity: 0, x: -10, duration: 0.35, ease: "back.out(2)" }, ">-0.1");
      };
  }
}

export function MotionSystem() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const scope = useRef<HTMLElement | null>(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const main = document.querySelector<HTMLElement>("main") ?? document.body;
    scope.current = main;
    const cleanups: (() => void)[] = [];
    let cancelled = false;

    let targets: HTMLElement[] = [];
    afterHydration().then(() => { if (!cancelled) start(); });
    const start = () => {
    const all = Array.from(main.querySelectorAll<HTMLElement>("h1, .section-title, .eyebrow, .section-copy, [data-motion]"))
      .filter((el) => !el.closest(EXCLUDE));
    // Samo prvi pasus u sekciji (uvodni), ostali ostaju mirni.
    const seenCopy = new Set<Element>();
    targets = all.filter((el) => {
      if (el.dataset['motion'] || !el.classList.contains("section-copy")) return true;
      const section = el.closest("section");
      if (!section || seenCopy.has(section)) return false;
      seenCopy.add(section);
      return true;
    });
    targets.forEach((el) => el.setAttribute("data-motion-pending", ""));

    fontsReady().then(() => {
      if (cancelled) return;
      const groups = new Map<HTMLElement, HTMLElement[]>();
      const singles: HTMLElement[] = [];
      for (const el of targets) {
        const g = el.closest<HTMLElement>("[data-motion-group]");
        if (g) groups.set(g, [...(groups.get(g) ?? []), el]); else singles.push(el);
      }
      const run = (trigger: HTMLElement, items: HTMLElement[], immediate: boolean) => {
        const tl = gsap.timeline({ paused: true });
        items.forEach((el, i) => {
          const v = variantOf(el);
          const play = v && build(el, v, cleanups);
          if (play) play(tl, i === 0 ? 0 : "-=0.55");
          else el.removeAttribute("data-motion-pending");
        });
        if (immediate) tl.play();
        else {
          const st = ScrollTrigger.create({ trigger, start: "top 85%", once: true, onEnter: () => tl.play() });
          cleanups.push(() => st.kill());
        }
        cleanups.push(() => tl.kill());
      };
      groups.forEach((items, g) => run(g, items, false));
      singles.forEach((el) => run(el, [el], el.tagName === "H1"));
      ScrollTrigger.refresh();
    });
    };

    return () => {
      cancelled = true;
      cleanups.forEach((c) => c());
      targets.forEach((el) => el.removeAttribute("data-motion-pending"));
    };
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
