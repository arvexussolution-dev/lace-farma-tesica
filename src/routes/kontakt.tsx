import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/kontakt")({
  head: () => pageHead("Kontakt", "Kontakt i veleprodaja farme LAĆE iz Tešice, Srbija. Informacije za poslovne partnere."),
  component: Page,
});

function Page() {
  return <ContentPage title="Kontakt" eyebrow="ZA POSLOVNE PARTNERE" contact><p>Farma LAĆE · Tešica, Srbija.</p><p className="mt-5">Kontakt podaci za veleprodaju još nisu objavljeni.</p></ContentPage>;
}
