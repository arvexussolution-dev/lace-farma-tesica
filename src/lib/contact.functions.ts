import { createServerFn } from '@tanstack/react-start';
import { contactSchema } from './contact-schema';
import { privacyPolicyUrl, collectionEnabled } from './contact-config';
export const submitContact = createServerFn({ method: 'POST' })
 .inputValidator((input: unknown) => contactSchema.parse(input))
 .handler(async ({ data }) => {
  // Public intake is intentional; never grant anonymous access to stored rows.
  if (!collectionEnabled) return { ok: false, error: 'Obrazac još nije dostupan. Pozovite nas na 060 463 1539.' };
  const { website: _honeypot, ...fields } = data;
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { error } = await supabaseAdmin.from('contact_submissions').insert({ ...fields, email: fields.email || null, privacy_policy_url: privacyPolicyUrl });
  if (error) return { ok: false, error: 'Slanje nije uspelo. Pozovite nas na 060 463 1539 ili pokušajte ponovo.' };
  return { ok: true, error: null };
 });
