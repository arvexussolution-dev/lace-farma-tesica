import { useId, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, CheckCircle2, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { contact } from "@/lib/lace-content";
import { privacyPolicyUrl, collectionEnabled } from "@/lib/contact-config";
import { contactSchema, frequencies } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

export function ContactSection({
  location = "",
  standalone = false,
}: {
  location?: string;
  standalone?: boolean;
}) {
  const uid = useId();
  const Heading = standalone ? "h1" : "h2";
  const send = useServerFn(submitContact);
  const [consent, setConsent] = useState(false);
  const [frequency, setFrequency] = useState("");
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!collectionEnabled || pending) return;
    const form = event.currentTarget;
    const raw = Object.fromEntries(new FormData(form));
    const result = contactSchema.safeParse({ ...raw, consent, frequency });
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    setErrors({});
    setFailure("");
    setPending(true);
    try {
      const response = await send({ data: result.data });
      if (response.ok) {
        setSuccess(true);
        form.reset();
      } else
        setFailure(
          response.error ||
            "Slanje nije uspelo. Pozovite nas na 060 463 1539 ili pokušajte ponovo.",
        );
    } catch {
      setFailure("Slanje nije uspelo. Pozovite nas na 060 463 1539 ili pokušajte ponovo.");
    } finally {
      setPending(false);
    }
  }
  const fields = [
    {
      name: "name",
      label: "Ime i prezime / naziv firme",
      placeholder: "Npr. Pekara Klas d.o.o.",
      type: "text",
      required: true,
      max: 150,
      autocomplete: "organization",
    },
    {
      name: "phone",
      label: "Telefon",
      placeholder: "06X XXX XXXX",
      type: "tel",
      required: true,
      max: 30,
      autocomplete: "tel",
    },
    {
      name: "email",
      label: "E-mail",
      placeholder: "vasa@adresa.rs",
      type: "email",
      required: false,
      max: 254,
      autocomplete: "email",
    },
    {
      name: "location",
      label: "Mesto isporuke",
      placeholder: "Grad ili opština",
      type: "text",
      required: true,
      max: 150,
      autocomplete: "address-level2",
    },
    {
      name: "quantity",
      label: "Potrebna količina",
      placeholder: "Npr. 5.000 komada nedeljno",
      type: "text",
      required: true,
      max: 150,
      autocomplete: "off",
    },
  ];
  return (
    <section
      id="upit"
      className="contact-band section-space scroll-mt-24 border-t border-border bg-secondary"
    >
      <div className="site-container grid gap-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="eyebrow text-primary">KONTAKT</p>
          <Heading className="section-title mt-5">Zatražite ponudu za redovnu isporuku</Heading>
          <p className="section-copy mt-6">
            Bilo da vam je potrebna{" "}
            <strong className="font-semibold text-primary">redovna isporuka, veća količina</strong>{" "}
            ili više informacija o saradnji — javite nam se i dogovorićemo detalje.
          </p>
          <div className="mt-10 space-y-6">
            <a
              href={contact.tel}
              className="flex items-center gap-4 font-display text-2xl font-semibold text-primary"
            >
              <Phone className="size-5 text-primary" />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="flex min-w-0 items-center gap-4 text-sm">
              <Mail className="size-5 shrink-0 text-primary" />
              <span className="break-all">{contact.email}</span>
            </a>
            <p className="flex items-start gap-4 text-sm leading-6 text-muted-foreground">
              <MapPin className="mt-1 size-5 shrink-0 text-primary" />
              {contact.address}
            </p>
          </div>
        </div>
        {success ? (
          <div
            role="status"
            className="flex min-h-80 flex-col justify-center border-t border-primary"
          >
            <CheckCircle2 className="mb-6 size-10 text-primary" />
            <h3 className="font-display text-3xl">Hvala. Vaš upit je primljen.</h3>
            <p className="mt-4 text-muted-foreground">Javljamo se u najkraćem roku.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="grid min-w-0 gap-6 sm:grid-cols-2"
            aria-label="Upit za redovnu isporuku"
          >
            {fields.map((field) => (
              <div key={field.name} className={field.name === "name" ? "sm:col-span-2" : ""}>
                <label htmlFor={`${uid}-${field.name}`} className="mb-3 block text-xs">
                  {field.label}
                  {field.required && <span className="text-primary"> *</span>}
                </label>
                <Input
                  id={`${uid}-${field.name}`}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  maxLength={field.max}
                  autoComplete={field.autocomplete}
                  required={field.required}
                  key={field.name === "location" ? location : field.name}
                  defaultValue={field.name === "location" ? location : ""}
                  className="h-12"
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? `${uid}-${field.name}-error` : undefined}
                />
                {errors[field.name] && (
                  <p id={`${uid}-${field.name}-error`} className="mt-2 text-xs text-destructive">
                    {errors[field.name]}
                  </p>
                )}
              </div>
            ))}
            <div>
              <label htmlFor={`${uid}-frequency`} className="mb-3 block text-xs">
                Učestalost isporuke <span className="text-primary">*</span>
              </label>
              <Select value={frequency} onValueChange={setFrequency}>
                <SelectTrigger
                  id={`${uid}-frequency`}
                  className="h-12 w-full"
                  aria-invalid={Boolean(errors["frequency"])}
                >
                  <SelectValue placeholder="Učestalost isporuke" />
                </SelectTrigger>
                <SelectContent>
                  {frequencies.map((v) => (
                    <SelectItem key={v} value={v}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors["frequency"] && (
                <p className="mt-2 text-xs text-destructive">Izaberite učestalost isporuke.</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${uid}-message`} className="mb-3 block text-xs">
                Poruka
              </label>
              <Textarea
                name="message"
                id={`${uid}-message`}
                maxLength={2000}
                placeholder="Dodatne informacije o saradnji"
                className="min-h-28"
              />
            </div>
            <div aria-hidden="true" className="hidden">
              <label htmlFor={`${uid}-website`}>Website</label>
              <Input
                name="website"
                id={`${uid}-website`}
                tabIndex={-1}
                autoComplete="off"
                defaultValue=""
              />
            </div>
            <div className="sm:col-span-2">
              <div className="flex items-start gap-3">
                <Checkbox
                  id={`${uid}-consent`}
                  checked={consent}
                  onCheckedChange={(v) => setConsent(v === true)}
                />
                <div className="text-xs leading-6 text-muted-foreground">
                  <label htmlFor={`${uid}-consent`}>
                    Upoznat/a sam sa Politikom privatnosti i načinom obrade mojih podataka u vezi sa
                    ovim upitom.
                  </label>{" "}
                  <Link
                    to={privacyPolicyUrl}
                    target="_blank"
                    className="text-foreground underline underline-offset-4"
                  >
                    Politika privatnosti
                  </Link>
                </div>
              </div>
              {errors["consent"] && (
                <p className="mt-2 text-xs text-destructive">{errors["consent"]}</p>
              )}
            </div>
            {!collectionEnabled && (
              <p className="text-xs leading-6 text-muted-foreground sm:col-span-2">
                Slanje upita je privremeno zatvoreno dok se završi politika privatnosti. Za ponudu
                pozovite{" "}
                <a href={contact.tel} className="text-primary">
                  {contact.phone}
                </a>{" "}
                ili nam pišite na e-mail.
              </p>
            )}
            {failure && (
              <p role="alert" className="text-sm text-destructive sm:col-span-2">
                {failure}
              </p>
            )}
            <Button
              disabled={!collectionEnabled || pending}
              type="submit"
              className="h-13 justify-between px-5 sm:col-span-2"
            >
              {pending ? "Slanje…" : "Zatražite ponudu"}
              {pending ? <LoaderCircle className="animate-spin" /> : <ArrowUpRight />}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
