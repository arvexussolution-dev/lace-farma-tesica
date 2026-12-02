import { localMedia } from "@/lib/local-media";
const goldMap = localMedia["mapa-srbije.webp"];
import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
const hubs = [
 { name: 'Novi Sad', x: 232, y: 198 }, { name: 'Beograd', x: 302, y: 326 },
 { name: 'Kragujevac', x: 375, y: 534 }, { name: 'Kruševac', x: 472, y: 667 },
 { name: 'Aleksinac', x: 525, y: 722 }, { name: 'Tešica', x: 516, y: 763 },
 { name: 'Niš', x: 565, y: 801 }, { name: 'Leskovac', x: 575, y: 880 }, { name: 'Vranje', x: 572, y: 974 },
];
export function DistributionMap({ onSelect, selected }: { onSelect: (city: string) => void; selected: string }) {
 const [hovered,setHovered] = useState('');
 const active = hovered || selected;
 const choose = (city: string) => { onSelect(city); document.getElementById('upit')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); };
 return <div className="distribution-experience min-w-0">
  <div className="gold-map-stage relative mx-auto w-full max-w-100">
   <img src={goldMap.url} width={768} height={1152} alt="Zlatni reljef Srbije" loading="lazy" className="h-full w-full object-contain" />
   <svg viewBox="0 0 768 1152" className="absolute inset-0 h-full w-full overflow-visible" aria-label="Čvorišta isporuke">
    {hubs.map(h => <a key={h.name} href="#upit" aria-label={`Isporuka: ${h.name}`} onMouseEnter={() => setHovered(h.name)} onMouseLeave={() => setHovered('')} onFocus={() => setHovered(h.name)} onBlur={() => setHovered('')} onClick={event => { event.preventDefault(); choose(h.name); }} className={`gold-map-point ${active===h.name ? 'point-active' : ''} ${h.name==='Tešica' ? 'point-origin' : ''}`}>
     {h.name==='Tešica' && <circle className="origin-pulse" cx={h.x} cy={h.y} r="22" />}
     <circle className="point-hit" cx={h.x} cy={h.y} r="22" /><circle className="point-dot" cx={h.x} cy={h.y} r={h.name==='Tešica' ? 12 : 7} />
     <text x={h.x-18} y={h.y+5} textAnchor="end">{h.name}</text>
    </a>)}
   </svg>
  </div>
  <div className="grid grid-cols-2 gap-2" aria-label="Mesta isporuke">
   {hubs.map(h => <Button key={h.name} variant="outline" onMouseEnter={() => setHovered(h.name)} onMouseLeave={() => setHovered('')} onFocus={() => setHovered(h.name)} onBlur={() => setHovered('')} onClick={() => choose(h.name)} aria-pressed={selected===h.name} className={`city-choice h-auto min-h-13 min-w-0 justify-between gap-2 whitespace-normal px-3 py-3 text-left ${h.name==='Tešica' ? 'col-span-2 -order-1 border-primary/50 bg-primary/10' : 'bg-background/30'} ${active===h.name ? 'border-primary text-primary' : ''}`}><span className="flex min-w-0 items-center gap-2"><MapPin className="shrink-0" /><span className="min-w-0"><span className="block text-xs">{h.name}{h.name==='Tešica' ? ' · farma' : ''}</span>{h.name==='Tešica' && <span className="mt-1 block text-[10px] text-primary">Izvorno čvorište</span>}</span></span><ArrowUpRight className="hidden shrink-0 opacity-60 xl:inline" /></Button>)}
  </div>
 </div>;
}
