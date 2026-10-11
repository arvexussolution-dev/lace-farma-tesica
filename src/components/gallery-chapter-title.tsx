import { useEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

type Props = {
  text: string;
  reducedMotion: boolean;
  triggerRef: RefObject<HTMLElement | null>;
};

/** Oversized editorial title above the gallery photos, animated per character with SplitText. */
export function GalleryChapterTitle({ text, reducedMotion, triggerRef }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(text);
  const outTween = useRef<gsap.core.Timeline | null>(null);

  // Exit current title, then swap to the new one.
  useEffect(() => {
    const root = rootRef.current;
    outTween.current?.kill();
    if (text === shown) {
      if (root) gsap.set(root.querySelectorAll(".gct-char"), { clearProps: "transform,opacity" });
      return;
    }
    if (reducedMotion || !root) {
      setShown(text);
      return;
    }
    const chars = root.querySelectorAll(".gct-char");
    outTween.current = gsap
      .timeline({
        onComplete: () => {
          setShown(text);
        },
      })
      .to(chars, {
        yPercent: -110,
        opacity: 0,
        rotationX: 45,
        duration: 0.32,
        ease: "power2.in",
        stagger: { each: 0.012, from: "start" },
      });
    return () => {
      outTween.current?.kill();
    };
  }, [text, shown, reducedMotion]);

  // Enter animation for the shown title.
  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root || reducedMotion) return;
      if (root.getBoundingClientRect().width === 0) return;
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const splits = Array.from(root.querySelectorAll<HTMLElement>(".gct-line")).map((line) =>
        SplitText.create(line, {
          type: mobile ? "words" : "chars,words",
          mask: mobile ? "words" : "chars",
          charsClass: "gct-char",
          wordsClass: "gct-word",
        }),
      );
      const targets = splits.flatMap((s) => (mobile ? s.words : s.chars));
      targets.forEach((t) => t.classList.add("gct-char"));
      gsap.timeline().from(targets, {
        yPercent: 115,
        opacity: 0,
        rotationX: mobile ? 0 : -70,
        transformOrigin: "50% 100%",
        duration: mobile ? 0.6 : 0.9,
        ease: "expo.out",
        stagger: { each: mobile ? 0.06 : 0.028, from: "start" },
      });
      return () => splits.forEach((s) => s.revert());
    },
    { scope: rootRef, dependencies: [shown, reducedMotion], revertOnUpdate: true },
  );

  // Subtle parallax tied to the same section scroll.
  useGSAP(
    () => {
      const trigger = triggerRef.current;
      const root = rootRef.current;
      if (!trigger || !root || reducedMotion) return;
      const media = gsap.matchMedia();
      media.add("(min-width: 768px)", () => {
        if (root.getBoundingClientRect().width === 0) return;
        gsap.fromTo(
          root.querySelector(".gct-layers"),
          { yPercent: 3 },
          {
            yPercent: -3,
            ease: "none",
            scrollTrigger: { trigger, start: "top top", end: "bottom bottom", scrub: 0.6 },
          },
        );
      });
      return () => media.revert();
    },
    { dependencies: [reducedMotion], revertOnUpdate: true },
  );

  return (
    <div ref={rootRef} className="gallery-chapter">
      <div className="gct-layers">
        <h3 className="sr-only">{shown}</h3>
        <span key={shown} className="gct-line gallery-chapter-text" aria-hidden="true">
          {shown}
        </span>
      </div>
    </div>
  );
}
