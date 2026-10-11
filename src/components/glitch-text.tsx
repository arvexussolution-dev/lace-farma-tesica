import { useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") gsap.registerPlugin(SplitText, useGSAP);

type Props = { children: string; intensity?: "nav" | "cta"; className?: string };

/** Kratak character glitch/flip na hover (miš) ili fokus tastaturom roditeljskog linka/dugmeta. */
export function GlitchText({ children, intensity = "nav", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = ref.current;
    const host = el?.closest<HTMLElement>("a,button");
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const split = SplitText.create(el, { type: "chars", charsClass: "glitch-char", aria: "none" });
    const strong = intensity === "cta";
    let tl: gsap.core.Timeline | null = null;

    const play = () => {
      if (tl?.isActive()) return;
      tl = gsap.timeline();
      tl.to(split.chars, {
        duration: strong ? 0.14 : 0.11,
        rotationX: () => gsap.utils.random(-90, 90),
        y: () => gsap.utils.random(strong ? -7 : -5, strong ? 7 : 5),
        x: () => gsap.utils.random(-2.5, 2.5),
        opacity: () => gsap.utils.random(0.15, 0.6),
        ease: "power2.in",
        stagger: { each: 0.018, from: "random" },
      }).to(split.chars, {
        duration: strong ? 0.26 : 0.22,
        rotationX: 0, y: 0, x: 0, opacity: 1,
        ease: "back.out(2.2)",
        stagger: { each: 0.016, from: "start" },
      });
    };
    const onEnter = (e: PointerEvent) => { if (e.pointerType === "mouse") play(); };
    const onFocus = () => { if (host.matches(":focus-visible")) play(); };
    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("focus", onFocus);
    return () => {
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("focus", onFocus);
      tl?.kill();
      split.revert();
    };
  }, { scope: ref, dependencies: [children, intensity] });

  return (
    <span className={`glitch-text ${className}`}>
      <span className="sr-only">{children}</span>
      <span ref={ref} aria-hidden="true" className="glitch-visual">{children}</span>
    </span>
  );
}
