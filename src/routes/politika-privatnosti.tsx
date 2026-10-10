import { createFileRoute, Link } from '@tanstack/react-router';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import policy from '@/lib/privacy-policy.md?raw';
import { pageHead } from '@/lib/site';
const publicPolicy = policy.replace(/<!--[\s\S]*?-->/g, '').trim();
export const Route = createFileRoute('/politika-privatnosti')({
 head: () => ({ ...pageHead('Politika privatnosti', 'Informacije o obradi podataka, kontakt upitima i pravima posetilaca sajta Živinarske farme Laće.'), meta: [...pageHead('Politika privatnosti', 'Informacije o obradi podataka, kontakt upitima i pravima posetilaca sajta Živinarske farme Laće.').meta, { name: 'robots', content: 'noindex, nofollow' }] }),
 component: PolicyPage,
});
function PolicyPage() {
 return <section className="section-space"><div className="site-container"><Link to="/" className="text-xs text-primary">LAĆE · Tešica</Link><div className="my-8 max-w-220 border-l-2 border-primary bg-secondary p-5"><p className="font-display text-base">Nacrt politike privatnosti</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Dokument sadrži stavke koje čekaju potvrdu. Slanje putem kontakt forme nije omogućeno do završetka politike.</p></div><article className="policy-copy max-w-220"><ReactMarkdown remarkPlugins={[remarkGfm]} components={{ a: ({ href, children }) => <a href={href} className="break-words text-primary underline underline-offset-4" {...(href?.startsWith('https://') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>, table: ({ children }) => <div className="policy-table"><table>{children}</table></div> }}>{publicPolicy}</ReactMarkdown></article></div></section>;
}
