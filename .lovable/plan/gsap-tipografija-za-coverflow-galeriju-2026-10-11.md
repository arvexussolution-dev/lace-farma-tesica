# GSAP tipografija za Coverflow galeriju

Menja se isključivo galerija na početnoj. Ostale sekcije, loader, video priča i mapa ostaju netaknuti.

## Naslovi po fotografijama (4 poglavlja, 8 fotografija)

```text
NAŠA FARMA        -> prilaz farmi, silosi
NAŠA PRIČA        -> viljuškar ispred hangara (objekat i rad farme)
NAŠI PROIZVODI    -> sortiranje, pakerica, pakovanja za otpremu
OD FARME DO VAS   -> hladnjača, kombi za isporuku
```
Fotografije se blago preuređuju da svako poglavlje ide u nizu. Postojeći opisi (alt/oznake) ostaju; ne dodaju se novi poslovni podaci.

## Šta korisnik vidi

- Ogroman krem naslov (oversized editorial) iza centralne fotografije, sa tankim zlatnim konturnim duplikatom koji prelazi preko fotografije — tekst deluje utkan u kompoziciju.
- Pri ulasku u novo poglavlje slova izlaze iz maske jedno po jedno (translateY + rotationX + opacity, mali stagger) i spajaju se u ceo naslov; prethodni naslov elegantno odlazi naviše.
- Mala zlatna oznaka poglavlja (01/04) i redni broj fotografije animirani po rečima.
- Suptilni parallax: naslov se kreće sporije od fotografija.
- Skrol unazad vraća sve obrnutim redom.

## Mobilni i reduced-motion
- Mobilni: zadržava se postojeći swipe bez zaključavanja skrola; naslov manji, iznad fotografija, jednostavniji reveal po rečima kada poglavlje postane aktivno.
- prefers-reduced-motion: naslovi statični, bez SplitText animacija.

## Tehnički detalji
- Dodati `gsap` i `@gsap/react` (SplitText i ScrollTrigger su sada besplatni u zvaničnom paketu).
- `useGSAP` u `coverflow-gallery.tsx`, registracija pluginova samo na klijentu (unutar efekta, bez SSR problema).
- Jedan izvor skrol napretka: postojeći rAF Coverflow ostaje kontroler fotografija; ScrollTrigger se veže na isti sticky element samo za parallax, a promena aktivnog poglavlja (izračunata iz istog indeksa) pokreće GSAP timeline za izlaz/ulaz naslova — nema dva konkurentna kontrolera.
- SplitText sa `mask: "chars"`, `type: "chars,words"`, `aria` labela na kontejneru za čitače ekrana; font sa punom podrškom za Č, Ć, Š, Ž, Đ (postojeći font projekta), provera da dijakritici nisu odsečeni maskom (dodatni padding linije).
- `chapter` polje dodato u `galleryItems` u `lace-content.ts`.
- Animacije samo transform/opacity; revert SplitText-a na resize i unmount.

## Provera
- Playwright desktop 1280 i mobilni 390/320: smena četiri naslova unapred i unazad, nema grešaka u konzoli, dijakritici vidljivi, reduced-motion statičan.
- Postojeći testovi prolaze.
