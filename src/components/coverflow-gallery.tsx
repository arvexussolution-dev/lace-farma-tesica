import { useCallback, useEffect, useRef, useState } from "react";
import { galleryItems } from "@/lib/lace-content";
import { Button } from "@/components/ui/button";
import { GalleryChapterTitle } from "@/components/gallery-chapter-title";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

const lastIndex = galleryItems.length - 1;

function clamp(value: number, minimum: number, maximum: number) {
  return Math.min(maximum, Math.max(minimum, value));
}

export function CoverflowGallery() {
  const storyRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const updateActive = useCallback((nextIndex: number) => {
    const safeIndex = clamp(nextIndex, 0, lastIndex);
    if (safeIndex === activeRef.current) return;
    activeRef.current = safeIndex;
    setActiveIndex(safeIndex);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const story = storyRef.current;
    if (!story) return;

    let frame = 0;
    const render = () => {
      frame = 0;
      if (window.matchMedia("(max-width: 767px)").matches) {
        const track = mobileTrackRef.current;
        if (!track) return;
        const center = track.scrollLeft + track.clientWidth / 2;
        let closestIndex = 0;
        let closestDistance = Infinity;
        Array.from(track.children).forEach((card, index) => {
          if (!(card instanceof HTMLElement)) return;
          const distance = Math.abs(
            card.offsetLeft - track.offsetLeft + card.offsetWidth / 2 - center,
          );
          if (distance < closestDistance) {
            closestIndex = index;
            closestDistance = distance;
          }
        });
        updateActive(closestIndex);
        return;
      }

      const rect = story.getBoundingClientRect();
      const travel = Math.max(1, story.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / travel, 0, 1) * lastIndex;
      updateActive(Math.round(progress));

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const delta = index - progress;
        const distance = Math.abs(delta);
        const direction = delta < 0 ? -1 : 1;
        const translate = delta * 54;
        const scale = Math.max(0.58, 1 - distance * 0.17);
        const rotate = direction * Math.min(36, distance * 22);
        const opacity = distance > 2.35 ? 0 : Math.max(0.18, 1 - distance * 0.36);
        card.style.transform = `translate3d(calc(-50% + ${translate}%), -50%, 0) scale(${scale}) rotateY(${-rotate}deg)`;
        card.style.opacity = `${opacity}`;
        card.style.zIndex = `${100 - Math.round(distance * 10)}`;
        card.style.visibility = distance > 2.5 ? "hidden" : "visible";
      });
    };

    const requestRender = () => {
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    render();
    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", requestRender);
    return () => {
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", requestRender);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion, updateActive]);

  const scrollDesktopTo = useCallback(
    (index: number) => {
      const story = storyRef.current;
      if (!story) return;
      const top = story.getBoundingClientRect().top + window.scrollY;
      const travel = story.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: top + travel * (index / lastIndex),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [reducedMotion],
  );

  const scrollMobileTo = useCallback(
    (index: number) => {
      const track = mobileTrackRef.current;
      const card = track?.children.item(index);
      if (!(card instanceof HTMLElement)) return;
      if (!track) return;
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft + card.offsetWidth / 2 - track.clientWidth / 2,
        behavior: reducedMotion ? "auto" : "smooth",
      });
      updateActive(index);
    },
    [reducedMotion, updateActive],
  );

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const next = clamp(activeRef.current + offset, 0, lastIndex);
    if (window.matchMedia("(max-width: 767px)").matches || reducedMotion) scrollMobileTo(next);
    else scrollDesktopTo(next);
  };

  const handleMobileScroll = () => {
    const track = mobileTrackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, index) => {
      if (!(child instanceof HTMLElement)) return;
      const distance = Math.abs(
        child.offsetLeft - track.offsetLeft + child.offsetWidth / 2 - center,
      );
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });
    updateActive(closestIndex);
  };

  const activeItem = galleryItems[activeIndex] ?? galleryItems[0];
  const titleProps = { text: activeItem.chapter, reducedMotion, triggerRef: storyRef };

  return (
    <section
      ref={storyRef}
      aria-labelledby="galerija-naslov"
      aria-roledescription="galerija fotografija"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="coverflow-story border-y border-border bg-background focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px]"
    >
      <div className="coverflow-stage">
        <div className="site-container coverflow-heading">
          <div className="min-w-0">
            <p className="eyebrow text-primary">POGLED NA FARMU</p>
            <h2 id="galerija-naslov" className="section-title mt-4">
              Farma izbliza
            </h2>
          </div>
          <p className="coverflow-count shrink-0 text-xs text-muted-foreground" aria-live="polite">
            <span className="text-primary">{String(activeIndex + 1).padStart(2, "0")}</span> /{" "}
            {String(galleryItems.length).padStart(2, "0")}
          </p>
        </div>

        <div className="coverflow-title-slot">
          <GalleryChapterTitle {...titleProps} />
        </div>

        <div className="coverflow-desktop" aria-hidden={reducedMotion}>
          {galleryItems.map((item, index) => (
            <Button
              key={item.alt}
              ref={(node) => {
                cardRefs.current[index] = node;
              }}
              type="button"
              variant="ghost"
              className="coverflow-card h-auto rounded-none p-0"
              aria-hidden={index !== activeIndex}
              tabIndex={index === activeIndex ? 0 : -1}
              aria-label={`Otvori fotografiju: ${item.alt}`}
              onClick={() => setOpenIndex(index)}
            >
              <img
                src={item.photo.url}
                alt={index === activeIndex ? item.alt : ""}
                width={1366}
                height={768}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </Button>
          ))}
        </div>

        <div className="coverflow-mobile-title">
          <GalleryChapterTitle {...titleProps} />
        </div>
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="coverflow-mobile"
          aria-label="Fotografije farme"
        >
          {galleryItems.map((item, index) => (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpenIndex(index)}
              aria-label={`Otvori fotografiju: ${item.alt}`}
              className={`coverflow-mobile-card h-auto rounded-none p-0 ${index === activeIndex ? "is-active" : ""}`}
              key={item.alt}
            >
              <img
                src={item.photo.url}
                alt={item.alt}
                width={1366}
                height={768}
                loading="lazy"
                decoding="async"
                draggable={false}
              />
            </Button>
          ))}
        </div>

        <div className="site-container coverflow-caption" key={activeItem.alt}>
          <p className="text-xs leading-6 text-foreground">
            <span className="font-semibold text-primary">{activeItem.group}</span>
            <span aria-hidden="true"> · </span>
            {activeItem.alt}
          </p>
        </div>
      </div>
      <Dialog
        open={openIndex !== null}
        onOpenChange={(open) => {
          if (!open) setOpenIndex(null);
        }}
      >
        <DialogContent className="coverflow-lightbox max-w-none border-0 bg-background/95 p-4 sm:p-8">
          <DialogTitle className="sr-only">
            {openIndex === null ? "Fotografija farme" : galleryItems[openIndex]?.alt}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Prikaz fotografije preko celog ekrana
          </DialogDescription>
          {openIndex !== null && galleryItems[openIndex] ? (
            <figure className="grid h-full min-h-0 grid-rows-[minmax(0,1fr)_auto] gap-4">
              <img
                src={galleryItems[openIndex].photo.url}
                alt={galleryItems[openIndex].alt}
                className="h-full min-h-0 w-full object-contain"
              />
              <figcaption className="mx-auto max-w-4xl text-center text-sm text-muted-foreground">
                <span className="text-primary">{galleryItems[openIndex].group}</span> ·{" "}
                {galleryItems[openIndex].alt}
              </figcaption>
            </figure>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
