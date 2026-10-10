import { createFileRoute } from '@tanstack/react-router';
import { ContactSection } from '@/components/contact-section';
import { pageHead } from '@/lib/site';
export const Route = createFileRoute('/kontakt')({
 head: () => pageHead('Kontakt', 'Zatražite ponudu za redovnu isporuku jaja sa farme LAĆE. Telefon: 060 463 1539. Vuka Karadžića bb, 18212 Tešica.'),
 component: () => <ContactSection standalone />,
});
