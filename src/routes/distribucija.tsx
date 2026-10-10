import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/distribucija")({
  head: () => pageHead("Distribucija", "Informacije o distribuciji konzumnih jaja i poslovnoj saradnji sa farmom LAĆE."),
  component: Page,
});

function Page() {
  return <ContentPage title="Distribucija" eyebrow="POSLOVNA SARADNJA"><p>Informacije o područjima distribucije i uslovima saradnje biće objavljene naknadno.</p></ContentPage>;
}
