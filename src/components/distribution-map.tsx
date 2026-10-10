import { Button } from '@/components/ui/button';
const hubs = [
 { name: 'Novi Sad', x: 130, y: 95 }, { name: 'Beograd', x: 168, y: 170 },
 { name: 'Kragujevac', x: 190, y: 258 }, { name: 'Kruševac', x: 212, y: 327 },
 { name: 'Aleksinac', x: 279, y: 351 }, { name: 'Tešica', x: 262, y: 378 },
 { name: 'Niš', x: 290, y: 414 }, { name: 'Leskovac', x: 292, y: 471 }, { name: 'Vranje', x: 287, y: 532 },
];
export function DistributionMap({ onSelect, selected }: { onSelect: (city: string) => void; selected: string }) {
 return <div className="grid min-w-0 items-center gap-8 sm:grid-cols-[1fr_130px]">
  <svg viewBox="0 0 410 600" role="img" aria-label="Stilizovana mapa čvorišta isporuke od Novog Sada do Vranja" className="distribution-map w-full max-w-110 justify-self-center">
   <path className="map-land" d="M107 32 L157 45 L173 78 L222 97 L214 131 L248 153 L266 194 L310 205 L313 239 L352 256 L343 295 L368 321 L348 354 L359 382 L341 419 L363 445 L337 466 L349 491 L324 512 L333 540 L312 565 L275 577 L263 557 L232 566 L221 537 L194 525 L175 491 L153 486 L150 456 L125 445 L131 411 L106 394 L119 363 L98 338 L104 315 L82 291 L92 265 L68 240 L91 209 L66 184 L76 155 L52 133 L77 104 L71 74 Z" />
   <path className="map-route" d="M130 95 C122 143 158 142 168 170 S188 224 190 258 S222 295 212 327 L279 351 L262 378 L290 414 L292 471 L287 532" />
   {hubs.map(h => <g key={h.name} className={h.name === 'Tešica' ? 'map-hub map-farm' : 'map-hub'}><circle cx={h.x} cy={h.y} r={h.name === 'Tešica' ? 10 : 5} /><text x={h.x < 250 ? h.x-13 : h.x+15} y={h.y+4} textAnchor={h.x < 250 ? 'end' : 'start'}>{h.name === 'Tešica' ? 'Tešica · farma' : h.name}</text></g>)}
  </svg>
  <div className="flex flex-wrap gap-2 sm:flex-col sm:gap-1" aria-label="Mesta isporuke">{hubs.map(h => <Button key={h.name} variant="ghost" className={`h-10 justify-start px-3 text-xs ${selected === h.name ? 'bg-accent text-primary' : 'text-muted-foreground'}`} onClick={() => onSelect(h.name)} aria-pressed={selected === h.name}>{h.name}</Button>)}</div>
 </div>;
}
