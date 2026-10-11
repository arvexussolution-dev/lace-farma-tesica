import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

type Props = {
  text: string;
  chapterNumber: number;
  chapterTotal: number;
  reducedMotion: boolean;
  triggerRef: RefObject<HTMLElement | null>;
  layer: 'fill' | 'outline';
};

/** Oversized editorial chapter title, animated per character with SplitText. */
export function GalleryChapterTitle({ text, chapterNumber, chapterTotal, reducedMotion, triggerRef, layer }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(text);
  const [shownNumber, setShownNumber] = useState(chapterNumber);
  const outTween = useRef<gsap.core.Timeline | null>(null);

  // Exit current title, then swap to the new one.
  useEffect(() => {
    if (text === shown) return;
    const root = rootRef.current;
    if (reducedMotion || !root) { setShown(text); setShownNumber(chapterNumber); return; }
    outTween.current?.kill();
    const chars = root.querySelectorAll('.gct-char');
    outTween.current = gsap.timeline({ onComplete: () => { setShown(text); setShownNumber(chapterNumber); } })
      .to(chars, { yPercent: -110, opacity: 0, rotationX: 45, duration: 0.32, ease: 'power2.in', stagger: { each: 0.012, from: 'start' } })
      .to(root.querySelectorAll('.gct-meta'), { opacity: 0, y: -8, duration: 0.2 }, 0);
    return () => { outTween.current?.kill(); };
  }, [text, chapterNumber, shown, reducedMotion]);

  // Enter animation for the shown title.
  useGSAP(() => {
    const root = rootRef.current;
    if (!root || reducedMotion) return;
    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const splits = Array.from(root.querySelectorAll<HTMLElement>('.gct-line')).map((line) =>
      SplitText.create(line, { type: mobile ? 'words' : 'chars,words', mask: mobile ? 'words' : 'chars', charsClass: 'gct-char', wordsClass: 'gct-word' }),
    );
    const targets = splits.flatMap((s) => (mobile ? s.words : s.chars));
    targets.forEach((t) => t.classList.add('gct-char'));
    const tl = gsap.timeline();
    tl.from(targets, {
      yPercent: 115, opacity: 0, rotationX: mobile ? 0 : -70, transformOrigin: '50% 100%',
      duration: mobile ? 0.6 : 0.9, ease: 'expo.out', stagger: { each: mobile ? 0.06 : 0.028, from: 'start' },
    });
    if (!mobile) tl.from(splits[0]?.chars ?? [], { letterSpacing: '0.4em', duration: 1, ease: 'power3.out' }, 0);
    tl.fromTo(root.querySelectorAll('.gct-meta'), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, 0.15);
    return () => splits.forEach((s) => s.revert());
  }, { scope: rootRef, dependencies: [shown, reducedMotion], revertOnUpdate: true });

  // Subtle parallax tied to the same section scroll.
  useGSAP(() => {
    const trigger = triggerRef.current;
    const root = rootRef.current;
    if (!trigger || !root || reducedMotion || window.matchMedia('(max-width: 767px)').matches) return;
    gsap.fromTo(root.querySelector('.gct-layers'), { yPercent: 12 }, {
      yPercent: -12, ease: 'none', scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
    });
  }, { dependencies: [reducedMotion] });

  return (
    <div ref={rootRef} className={`gallery-chapter gallery-chapter--${layer}`} aria-hidden={layer === 'outline' || undefined}>
      {layer === 'fill' ? (
        <p className="gct-meta gallery-chapter-meta">
          Poglavlje <span className="text-primary">{String(shownNumber).padStart(2, '0')}</span> / {String(chapterTotal).padStart(2, '0')}
        </p>
      ) : null}
      <div className="gct-layers">
        {layer === 'fill' ? <h3 className="sr-only">{shown}</h3> : null}
        <span key={shown} className="gct-line gallery-chapter-text" aria-hidden="true">{shown}</span>
      </div>
    </div>
  );
}
