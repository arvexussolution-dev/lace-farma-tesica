import { createFileRoute } from '@tanstack/react-router';
import { Homepage } from '@/components/homepage';
export const Route = createFileRoute('/')({
 head: () => ({ meta: [
  { title: 'Živinarska farma Laće | Sveža jaja, isporuka širom Srbije' },
  { name: 'description', content: 'Proizvodnja, pakovanje i isporuka svežih jaja iz Tešice kod Aleksinca. Preko 50.000 grla, 20+ godina porodičnog iskustva, isporuka od Novog Sada do Vranja.' },
  { property: 'og:title', content: 'Živinarska farma Laće — sveža jaja iz Tešice' },
  { property: 'og:description', content: 'Veleprodaja i redovna isporuka svežih jaja širom Srbije. Porodična farma sa preko 50.000 grla i sopstvenim voznim parkom.' },
  { property: 'og:locale', content: 'sr_RS' },
  { property: 'og:type', content: 'website' },
  { name: 'twitter:card', content: 'summary_large_image' },
 ] }),
 component: Homepage,
});
