import { z } from 'zod';
export const frequencies = ['Jednokratno', 'Nedeljno', 'Dva puta nedeljno', 'Mesečno', 'Dogovorno'] as const;
export const contactSchema = z.object({
 name: z.string().trim().min(2, 'Unesite ime ili naziv firme.').max(150),
 phone: z.string().trim().min(7).max(30).regex(/^[+\d\s()/-]+$/, 'Unesite broj telefona na koji možemo da vas dobijemo.').refine(v => v.replace(/\D/g,'').length >= 7, 'Unesite broj telefona na koji možemo da vas dobijemo.'),
 email: z.union([z.literal(''), z.string().trim().email('Unesite ispravnu e-mail adresu.').max(254)]),
 location: z.string().trim().min(2, 'Unesite mesto isporuke.').max(150),
 quantity: z.string().trim().min(1, 'Unesite potrebnu količinu.').max(150),
 frequency: z.enum(frequencies),
 message: z.string().trim().max(2000),
 consent: z.boolean().refine(v => v, 'Potrebna je saglasnost za obradu podataka.'),
 website: z.string().max(0),
});
