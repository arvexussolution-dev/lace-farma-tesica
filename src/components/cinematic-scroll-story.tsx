import { useEffect, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  desktopScrollSheets,
  mobileScrollSheets,
  scrollSequence,
} from '@/lib/scroll-sequence-assets';

const chapters = [
  { start: 0, end: 79, text: 'Svaki početak nosi novu priču.' },
  { start: 80, end: 119, text: 'Prvi koraci počinju pažnjom.' },
  { start: 120, end: 159, text: 'Briga raste iz dana u dan.' },
  { start: 160, end: 201, text: 'U Tešici, tradicija i posvećenost od 2004. godine.' },
] as const;

type LoadedSheet = HTMLImageElement | null;

function drawFrame(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  frame: number,
  frameWidth: number,
  frameHeight: number,
) {
  const context = canvas.getContext('2d', { alpha: false });
  if (!context) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const width = Math.round(canvas.clientWidth * dpr);
  const height = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  const localFrame = frame % scrollSequence.framesPerSheet;
  const sourceX = (localFrame % scrollSequence.sheetColumns) * frameWidth;
  const sourceY = Math.floor(localFrame / scrollSequence.sheetColumns) * frameHeight;
  const scale = Math.max(width / frameWidth, height / frameHeight);
  const drawWidth = frameWidth * scale;
  const drawHeight = frameHeight * scale;

  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--background').trim();
  context.fillRect(0, 0, width, height);
  context.drawImage(
    image,
    sourceX,
    sourceY,
    frameWidth,
    frameHeight,
    (width - drawWidth) / 2,
    (height - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
}

export function CinematicScrollStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sheetsRef = useRef<LoadedSheet[]>([]);
  const animationRef = useRef<number>(0);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReduced = media.matches;
    setReducedMotion(isReduced);
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const sources = isMobile ? mobileScrollSheets : desktopScrollSheets;
    const dimensions = isMobile ? scrollSequence.mobileFrame : scrollSequence.desktopFrame;
    let cancelled = false;
    let completed = 0;
    const loaded: LoadedSheet[] = Array.from({ length: sources.length }, () => null);
    sheetsRef.current = loaded;

    const markComplete = (index: number, image: HTMLImageElement | null) => {
      if (cancelled) return;
      loaded[index] = image;
      completed += 1;
      setProgress(Math.round((completed / sources.length) * 100));
      if (image && index === 0 && canvasRef.current) {
        drawFrame(canvasRef.current, image, 0, dimensions.width, dimensions.height);
      }
      if (completed === sources.length) setReady(true);
    };

    sources.forEach((source, index) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => markComplete(index, image);
      image.onerror = () => markComplete(index, null);
      image.src = source;
    });

    const fallback = window.setTimeout(() => setReady(true), 9000);
    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const dimensions = isMobile ? scrollSequence.mobileFrame : scrollSequence.desktopFrame;

    if (reducedMotion) {
      const finalFrame = scrollSequence.frameCount - 1;
      const sheet = sheetsRef.current[Math.floor(finalFrame / scrollSequence.framesPerSheet)];
      if (canvasRef.current && sheet) {
        drawFrame(canvasRef.current, sheet, finalFrame, dimensions.width, dimensions.height);
      }
      setActiveChapter(chapters.length - 1);
      return;
    }

    const updateTarget = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(section.offsetHeight - window.innerHeight, 1);
      const sectionProgress = Math.min(1, Math.max(0, -rect.top / distance));
      targetFrameRef.current = sectionProgress * (scrollSequence.frameCount - 1);
      const targetFrame = Math.round(targetFrameRef.current);
      const targetChapter = chapters.findIndex(({ start, end }) => targetFrame >= start && targetFrame <= end);
      if (targetChapter >= 0) setActiveChapter(targetChapter);
    };

    const handleResize = () => {
      lastDrawnRef.current = -1;
      updateTarget();
    };

    const render = () => {
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * 0.18;
      const frame = Math.min(
        scrollSequence.frameCount - 1,
        Math.max(0, Math.round(currentFrameRef.current)),
      );
      if (frame !== lastDrawnRef.current) {
        const sheetIndex = Math.floor(frame / scrollSequence.framesPerSheet);
        const sheet = sheetsRef.current[sheetIndex];
        if (canvasRef.current && sheet) {
          drawFrame(canvasRef.current, sheet, frame, dimensions.width, dimensions.height);
          lastDrawnRef.current = frame;
        }
      }
      animationRef.current = window.requestAnimationFrame(render);
    };

    updateTarget();
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', handleResize);
    animationRef.current = window.requestAnimationFrame(render);
    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationRef.current);
    };
  }, [ready, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className={`cinematic-story relative ${reducedMotion ? 'cinematic-story-reduced' : ''}`}
      aria-label="Priča o počecima farme Laće"
    >
      <div className="cinematic-stage sticky top-22 isolate overflow-hidden bg-background">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="cinematic-veil absolute inset-0" aria-hidden="true" />

        <div className="site-container relative z-10 flex h-full items-end pb-14 sm:pb-18">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.text}
              className={`cinematic-copy absolute bottom-20 left-0 right-0 ${activeChapter === index ? 'is-active' : ''}`}
              aria-hidden={activeChapter !== index}
            >
              <p className="eyebrow text-primary">LAĆE · TEŠICA</p>
              <p className="mt-4 max-w-210 font-display text-3xl font-medium leading-tight sm:text-5xl lg:text-6xl">
                {chapter.text}
              </p>
              {index === chapters.length - 1 && (
                <div className="mt-8 flex items-end justify-between gap-6">
                  <div className="font-display text-5xl font-extrabold leading-none sm:text-7xl">LAĆE<span className="text-primary">.</span></div>
                  <span className="hidden items-center gap-3 text-xs text-foreground/75 sm:flex"><ArrowDown className="size-4" />Nastavite ka isporuci</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={`cinematic-loader absolute inset-0 z-20 grid place-items-center bg-background ${ready ? 'is-ready' : ''}`} aria-live="polite" aria-label={`Učitavanje priče ${progress}%`}>
          <div className="flex flex-col items-center">
            <div className="loader-egg" aria-hidden="true" />
            <div className="mt-10 w-44">
              <div className="h-px bg-border"><div className="h-px bg-primary transition-[width] duration-200" style={{ width: `${progress}%` }} /></div>
              <p className="mt-4 text-center font-display text-sm tabular-nums text-muted-foreground">{progress}%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}