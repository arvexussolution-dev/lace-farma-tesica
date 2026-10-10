import { useEffect, useRef, useState } from 'react';
export function ScrollCounter({ value }: { value: number }) {
 const ref = useRef<HTMLSpanElement>(null);
 const [number, setNumber] = useState(value);
 useEffect(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const element = ref.current; if (!element) return;
  let frame = 0;
  const observer = new IntersectionObserver(entries => {
   if (!entries.some(e => e.isIntersecting)) return;
   observer.disconnect(); const start = performance.now();
   const animate = (time: number) => { const progress = Math.min((time-start)/1400,1); setNumber(Math.round(value*(1-Math.pow(1-progress,3)))); if (progress < 1) frame=requestAnimationFrame(animate); };
   frame=requestAnimationFrame(animate);
  }, { threshold: .5 });
  observer.observe(element); return () => { observer.disconnect(); cancelAnimationFrame(frame); };
 }, [value]);
 return <span ref={ref} aria-label={`${value.toLocaleString('sr-Latn-RS')}+`}><span aria-hidden="true">{number.toLocaleString('sr-Latn-RS')}+</span></span>;
}
