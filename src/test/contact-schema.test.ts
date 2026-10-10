import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/contact-schema';
import { collectionEnabled } from '@/lib/contact-config';
const valid = { name:'Provera firme', phone:'060 463 1539', email:'', location:'Niš', quantity:'5000 komada', frequency:'Nedeljno', message:'', consent:true, website:'' };
describe('Wholesale enquiry rules', () => {
 it.each(['name','phone','location','quantity'])('requires %s', field => {
  expect(contactSchema.safeParse({ ...valid, [field]:'' }).success).toBe(false);
 });
 it('allows omitted optional email and message values', () => { expect(contactSchema.safeParse(valid).success).toBe(true); });
 it.each(['Jednokratno','Nedeljno','Dva puta nedeljno','Mesečno','Dogovorno'])('accepts %s frequency', frequency => {
  expect(contactSchema.safeParse({ ...valid,frequency }).success).toBe(true);
 });
 it('rejects any other frequency', () => { expect(contactSchema.safeParse({ ...valid, frequency:'Svakodnevno' }).success).toBe(false); });
 it('requires acknowledgement of privacy terms', () => { expect(contactSchema.safeParse({ ...valid, consent:false }).success).toBe(false); });
 it('rejects filled honeypot', () => { expect(contactSchema.safeParse({ ...valid, website:'spam' }).success).toBe(false); });
 it('rejects non-phone input', () => { expect(contactSchema.safeParse({ ...valid, phone:'abcdefghijk' }).success).toBe(false); });
 it('rejects invalid optional email', () => { expect(contactSchema.safeParse({ ...valid, email:'invalid' }).success).toBe(false); });
 it('does not enable collection while the supplied policy is a draft', () => { expect(collectionEnabled).toBe(false); });
});
