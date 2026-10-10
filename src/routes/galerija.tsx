import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/galerija")({
  head: () => pageHead("Galerija", "Galerija farme LAĆE iz Tešice. Fotografije farme i konzumnih jaja."),
  component: Page,
});

function Page() {
  return <ContentPage title="Galerija" eyebrow="POGLED NA FARMU"><p>Fotografije farme i proizvoda biće objavljene uskoro.</p></ContentPage>;
}
