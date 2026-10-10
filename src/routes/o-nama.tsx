import { createFileRoute } from "@tanstack/react-router";
import { ContentPage } from "@/components/content-page";
import { pageHead } from "@/lib/site";

export const Route = createFileRoute("/o-nama")({
  head: () => pageHead("O nama", "Farma LAĆE iz Tešice, Srbija. Upoznajte farmu i proizvodnju konzumnih jaja."),
  component: Page,
});

function Page() {
  return <ContentPage title="O nama" eyebrow="FARMA LAĆE"><p>Farma LAĆE nalazi se u Tešici, u Srbiji, i bavi se proizvodnjom konzumnih jaja.</p></ContentPage>;
}
