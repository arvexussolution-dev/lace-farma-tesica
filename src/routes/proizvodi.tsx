import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/proizvodi")({
  head: () => pageHead("Proizvodi", "Konzumna jaja farme LAĆE iz Tešice. Informacije o proizvodima i asortimanu."),
  component: Page,
});

function Page() {
  return <ContentPage title="Proizvodi" eyebrow="KONZUMNA JAJA"><p>Konzumna jaja sa farme LAĆE u Tešici. Detalji asortimana i pakovanja biće objavljeni naknadno.</p></ContentPage>;
}
