import { localMedia } from "@/lib/local-media";
const logo = localMedia["lace-logo.svg"];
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

type LoadedSheet = ImageBitmap;

function drawFrame(
  canvas: HTMLCanvasElement,
  image: LoadedSheet,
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

  // Canvas resizing resets context state; restore high-quality interpolation afterwards.
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';

  const localFrame = frame % scrollSequence.framesPerSheet;
  const sourceX = (localFrame % scrollSequence.sheetColumns) * frameWidth;
  const sourceY = Math.floor(localFrame / scrollSequence.sheetColumns) * frameHeight;
  const scale = Math.max(width / frameWidth, height / frameHeight);
  const drawWidth = frameWidth * scale;
  const drawHeight = frameHeight * scale;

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
  const sheetsRef = useRef(new Map<number, LoadedSheet>());
  const blobsRef = useRef<(Blob | null)[]>([]);
  const requestedRef = useRef(new Set<number>());
  const wantedRef = useRef(new Set<number>());
  const disposedRef = useRef(false);
  const dimensionsRef = useRef<{ width: number; height: number }>(scrollSequence.desktopFrame);

  const prepareSheets = (index: number) => {
    const wanted = new Set([index - 1, index, index + 1].filter(i => i >= 0 && i < blobsRef.current.length));
    wantedRef.current = wanted;
    for (const [i, bitmap] of sheetsRef.current) {
      if (!wanted.has(i)) { bitmap.close(); sheetsRef.current.delete(i); }
    }
    for (const i of wanted) {
      const blob = blobsRef.current[i];
      if (!blob || sheetsRef.current.has(i) || requestedRef.current.has(i)) continue;
      requestedRef.current.add(i);
      void createImageBitmap(blob).then(bitmap => {
        if (disposedRef.current || !wantedRef.current.has(i)) { bitmap.close(); return; }
        sheetsRef.current.set(i, bitmap);
        if (i === 0 && canvasRef.current && lastDrawnRef.current < 0) {
          const dimensions = dimensionsRef.current;
          drawFrame(canvasRef.current, bitmap, 0, dimensions.width, dimensions.height);
        }
      }).catch(() => {}).finally(() => requestedRef.current.delete(i));
    }
  };
  const animationRef = useRef<number>(0);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const loadedProgressRef = useRef(1);
  const [progress, setProgress] = useState(1);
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
    dimensionsRef.current = dimensions;
    disposedRef.current = false;
    let cancelled = false;
    let completed = 0;
    let progressAnimation = 0;
    let revealTimer = 0;
    const startedAt = performance.now();
    let displayedProgress = 1;
    let previousTime = startedAt;
    const advanceProgress = (now: number) => {
      if (cancelled) return;
      const elapsed = Math.min(now - previousTime, 100);
      previousTime = now;
      const pacedTarget = Math.min(100, 1 + ((now - startedAt) / 3000) * 99);
      const target = Math.min(loadedProgressRef.current, pacedTarget);
      displayedProgress = Math.min(target, displayedProgress + elapsed * 0.033);
      setProgress(Math.floor(displayedProgress));
      if (displayedProgress >= 100) {
        revealTimer = window.setTimeout(() => setReady(true), 450);
        return;
      }
      progressAnimation = window.requestAnimationFrame(advanceProgress);
    };
    progressAnimation = window.requestAnimationFrame(advanceProgress);
    blobsRef.current = Array.from({ length: sources.length }, () => null);
    sources.forEach((source, index) => {
      void fetch(source).then(response => {
        if (!response.ok) throw new Error('Frame asset unavailable');
        return response.blob();
      }).then(blob => {
        if (cancelled) return;
        blobsRef.current[index] = blob;
        if (index <= 1) prepareSheets(0);
      }).catch(() => {}).finally(() => {
        if (cancelled) return;
        completed += 1;
        loadedProgressRef.current = Math.max(1, Math.round((completed / sources.length) * 100));
      });
    });

    const fallback = window.setTimeout(() => { loadedProgressRef.current = 100; }, 9000);
    return () => {
      cancelled = true;
      disposedRef.current = true;
      for (const bitmap of sheetsRef.current.values()) bitmap.close();
      sheetsRef.current.clear();
      blobsRef.current = [];
      window.clearTimeout(fallback);
      window.clearTimeout(revealTimer);
      window.cancelAnimationFrame(progressAnimation);
    };
  }, []);

  useEffect(() => {
    if (ready) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const dimensions = dimensionsRef.current;

    if (reducedMotion) {
      const finalFrame = scrollSequence.frameCount - 1;
      const finalIndex = Math.floor(finalFrame / scrollSequence.framesPerSheet);
      prepareSheets(finalIndex);
      const sheet = sheetsRef.current.get(finalIndex);
      if (canvasRef.current && sheet) {
        drawFrame(canvasRef.current, sheet, finalFrame, dimensions.width, dimensions.height);
      }
      setActiveChapter(chapters.length - 1);
      const drawPoster = () => {
        prepareSheets(finalIndex);
        const poster = sheetsRef.current.get(finalIndex);
        if (canvasRef.current && poster) drawFrame(canvasRef.current, poster, finalFrame, dimensions.width, dimensions.height);
      };
      const posterTimer = window.setInterval(drawPoster, 150);
      window.addEventListener('resize', drawPoster);
      return () => { window.clearInterval(posterTimer); window.removeEventListener('resize', drawPoster); };
    }

    const updateTarget = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(section.offsetHeight - window.innerHeight, 1);
      const sectionProgress = Math.min(1, Math.max(0, -rect.top / distance));
      targetFrameRef.current = sectionProgress * (scrollSequence.frameCount - 1);
    };

    const handleResize = () => {
      lastDrawnRef.current = -1;
      updateTarget();
    };

    let previousRenderTime = performance.now();
    const render = (now: number) => {
      const elapsed = Math.min(now - previousRenderTime, 64);
      previousRenderTime = now;
      currentFrameRef.current += (targetFrameRef.current - currentFrameRef.current) * (1 - Math.exp(-elapsed / 85));
      const frame = Math.min(
        scrollSequence.frameCount - 1,
        Math.max(0, Math.round(currentFrameRef.current)),
      );
      if (frame !== lastDrawnRef.current) {
        const sheetIndex = Math.floor(frame / scrollSequence.framesPerSheet);
        prepareSheets(sheetIndex);
        const sheet = sheetsRef.current.get(sheetIndex);
        if (canvasRef.current && sheet) {
          drawFrame(canvasRef.current, sheet, frame, dimensions.width, dimensions.height);
          lastDrawnRef.current = frame;
          const chapter = chapters.findIndex(({ start, end }) => frame >= start && frame <= end);
          if (chapter >= 0) setActiveChapter(chapter);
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

      </div>
      <div className={`cinematic-loader fixed inset-0 z-50 grid place-items-center bg-background ${ready ? 'is-ready' : ''}`} role="progressbar" aria-label="Učitavanje priče" aria-valuemin={1} aria-valuemax={100} aria-valuenow={progress}>
        <div className="flex flex-col items-center">
          <div className="loader-logo" aria-hidden="true">
            <img src={logo.url} alt="" className="loader-logo-base" />
            <div className="loader-logo-fill" style={{ height: `${progress}%` }}>
              <img src={logo.url} alt="" />
            </div>
          </div>
          <p className="mt-8 text-center font-display text-xl tabular-nums text-foreground">{progress}%</p>
        </div>
      </div>
    </section>
  );
}