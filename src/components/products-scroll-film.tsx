import { useEffect, useRef, useState } from "react";
import poster from "@/assets/products-sequence/poster.asset.json";
import video from "@/assets/products-sequence/video.asset.json";
import "./products-scroll-film.css";
import { eggSizes } from "@/lib/egg-sizes";

const sheets = Object.entries(
  import.meta.glob<{ url: string }>("/src/assets/products-sequence/sheet-*.asset.json", {
    eager: true,
    import: "default",
  }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, asset]) => asset.url);

export function ProductsScrollFilm() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setFallback(media.matches);
    change();
    media.addEventListener("change", change);
    if (!section || !canvas || fallback || media.matches)
      return () => media.removeEventListener("change", change);
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) {
      setFallback(true);
      return () => media.removeEventListener("change", change);
    }
    let disposed = false,
      active = false,
      started = false;
    let raf = 0,
      target = 0,
      current = 0,
      lastTime = 0,
      lastDrawn = -1;
    const abort = new AbortController();
    const blobs = new Map<number, Blob>();
    const bitmaps = new Map<number, ImageBitmap>();
    const pending = new Set<number>();
    const evict = () => {
      const center = Math.floor(Math.round(current) / 8);
      for (const [i, bitmap] of bitmaps) {
        if (Math.abs(i - center) > 1) {
          bitmap.close();
          bitmaps.delete(i);
        }
      }
    };
    const requestTick = () => {
      if (!disposed && !raf && active) raf = requestAnimationFrame(tick);
    };
    const decode = (i: number) => {
      const blob = blobs.get(i);
      if (!blob || bitmaps.has(i) || pending.has(i)) return;
      pending.add(i);
      createImageBitmap(blob)
        .then((bitmap) => {
          if (disposed) {
            bitmap.close();
            return;
          }
          bitmaps.set(i, bitmap);
          evict();
          requestTick();
        })
        .catch(() => {
          if (!disposed) setFallback(true);
        })
        .finally(() => pending.delete(i));
    };
    function tick(time: number) {
      raf = 0;
      if (disposed || !active || !ctx || !canvas) return;
      const dt = Math.min(64, lastTime ? time - lastTime : 16);
      lastTime = time;
      current += (target - current) * (1 - Math.exp(-dt / 85));
      if (Math.abs(target - current) < 0.025) current = target;
      const frame = Math.max(0, Math.min(192, Math.round(current)));
      const sheet = Math.floor(frame / 8);
      evict();
      decode(sheet);
      decode(sheet - 1);
      decode(sheet + 1);
      const bitmap = bitmaps.get(sheet);
      if (bitmap && frame !== lastDrawn) {
        const scale = Math.min(canvas.width / 960, canvas.height / 540);
        const width = 960 * scale;
        const height = 540 * scale;
        ctx.fillStyle = getComputedStyle(sectionRef.current ?? canvas).backgroundColor;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
          bitmap,
          ((frame % 8) % 2) * 960,
          Math.floor((frame % 8) / 2) * 540,
          960,
          540,
          (canvas.width - width) / 2,
          (canvas.height - height) / 2,
          width,
          height,
        );
        canvas.dataset["frame"] = String(frame);
        canvas.dataset["ready"] = "true";
        lastDrawn = frame;
      }
      if (Math.abs(target - current) > 0.025) requestTick();
    }
    const update = () => {
      const rect = section.getBoundingClientRect();
      target =
        Math.max(
          0,
          Math.min(1, -rect.top / Math.max(1, section.offsetHeight - window.innerHeight)),
        ) * 192;
      active = rect.top < window.innerHeight && rect.bottom > 0;
      if (active) requestTick();
      else lastTime = 0;
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      lastDrawn = -1;
      update();
    };
    const intersection = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || started) return;
        started = true;
        sheets.forEach((url, i) => {
          fetch(url, { signal: abort.signal })
            .then((response) => {
              if (!response.ok) throw new Error("Film unavailable");
              return response.blob();
            })
            .then((blob) => {
              if (disposed) return;
              blobs.set(i, blob);
              if (Math.abs(i - Math.floor(Math.round(current) / 8)) <= 1) decode(i);
              requestTick();
            })
            .catch(() => {
              if (!disposed) setFallback(true);
            });
        });
      },
      { rootMargin: "100% 0px" },
    );
    intersection.observe(section);
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener("scroll", update, { passive: true });
    resize();
    return () => {
      disposed = true;
      abort.abort();
      cancelAnimationFrame(raf);
      intersection.disconnect();
      observer.disconnect();
      window.removeEventListener("scroll", update);
      media.removeEventListener("change", change);
      bitmaps.forEach((bitmap) => bitmap.close());
      bitmaps.clear();
      blobs.clear();
    };
  }, [fallback]);

  return (
    <section
      ref={sectionRef}
      className={`products-film ${fallback ? "products-film-static" : ""}`}
      aria-label="Proizvodi LAĆE i težinske klase jaja"
      data-motion-off
    >
      <div className="products-film-stage">
        <div className="products-film-heading">
          <p className="eyebrow text-primary">LAĆE · KONZUMNA JAJA</p>
          <h2>Veličina po vašoj meri</h2>
        </div>
        <div className="products-film-media">
          {fallback ? (
            <video
              src={video.url}
              poster={poster.url}
              controls
              playsInline
              preload="none"
              aria-label="Snimak pakovanja jaja LAĆE"
            />
          ) : (
            <>
              <img
                src={poster.url}
                width={960}
                height={540}
                alt="Originalno pakovanje konzumnih jaja LAĆE"
                loading="lazy"
              />
              <canvas ref={canvasRef} aria-hidden="true" />
            </>
          )}
        </div>
        <dl className="products-film-sizes" aria-label="Raspoložive težinske klase jaja">
          {eggSizes.map(({ size, weight, min, max }) => (
            <div key={size} className="products-film-size">
              <dt>{size}</dt>
              <dd
                aria-label={
                  size === "M" || size === "L" ? `Od ${min} do manje od ${max} grama` : undefined
                }
              >
                {weight}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
