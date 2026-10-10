import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/proizvodnja")({
  head: () => pageHead("Proizvodnja", "Proizvodnja konzumnih jaja na farmi LAĆE u Tešici sa preko 50.000 kokošaka nosilja."),
  component: Page,
});

function Page() {
  return <ContentPage title="Proizvodnja" eyebrow="SA NAŠE FARME"><p>Na farmi LAĆE nalazi se preko 50.000 kokošaka nosilja. Naša delatnost je proizvodnja konzumnih jaja.</p></ContentPage>;
}
