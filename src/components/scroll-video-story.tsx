import { useEffect, useRef, useState } from 'react';
import videoAsset from '@/assets/o_nama.mp4.asset.json';

interface Chapter {
  start: number;
  end: number;
  text: string;
}

const chapters: Chapter[] = [
  { start: 0, end: 0.3, text: 'Tradicija koja se razvija kroz generacije.' },
  { start: 0.35, end: 0.65, text: 'Pažljivo organizovan proces i savremena oprema.' },
  { start: 0.7, end: 1, text: 'Odgovornost i posvećenost svakom detalju.' },
];

export function ScrollVideoStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);

    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => setIsReady(true);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    if (video.readyState >= 1) setIsReady(true);

    return () => video.removeEventListener('loadedmetadata', handleLoadedMetadata);
  }, []);

  useEffect(() => {
    if (!isReady || reducedMotion) return;

    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    let targetTime = 0;
    let currentTime = 0;
    let rafId: number;
    let lastTime = performance.now();

    const updateScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollHeight = section.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / scrollHeight));
      
      targetTime = progress * video.duration;
      
      // Update active chapter based on progress
      const currentProgress = progress;
      const chapterIndex = chapters.findIndex(c => currentProgress >= c.start && currentProgress <= c.end);
      if (chapterIndex !== -1) {
        setActiveChapter(chapterIndex);
      }
    };

    const smoothScroll = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      // Smooth interpolation for video scrubbing
      currentTime += (targetTime - currentTime) * (1 - Math.exp(-dt / 100));
      
      if (Math.abs(currentTime - video.currentTime) > 0.01) {
        video.currentTime = currentTime;
      }

      rafId = requestAnimationFrame(smoothScroll);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    rafId = requestAnimationFrame(smoothScroll);

    return () => {
      window.removeEventListener('scroll', updateScroll);
      cancelAnimationFrame(rafId);
    };
  }, [isReady, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className={`cinematic-story relative ${reducedMotion ? 'cinematic-story-reduced' : ''}`}
      style={{ height: reducedMotion ? 'auto' : '600vh' }}
      aria-label="Video priča o farmi Laće"
    >
      <div className="cinematic-stage sticky top-22 isolate overflow-hidden bg-background">
        <video
          ref={videoRef}
          src={videoAsset.url}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className="cinematic-veil absolute inset-0" aria-hidden="true" />

        <div className="site-container relative z-10 flex h-full items-end pb-14 sm:pb-18">
          {chapters.map((chapter, index) => (
            <div
              key={index}
              className={`cinematic-copy absolute bottom-20 left-0 right-0 ${activeChapter === index ? 'is-active' : ''}`}
              aria-hidden={activeChapter !== index}
            >
              <p className="eyebrow text-primary">LAĆE · O NAMA</p>
              <p className="mt-4 max-w-210 font-display text-3xl font-medium leading-tight sm:text-5xl lg:text-6xl">
                {chapter.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
