# Proizvodi — snimak preko celog ekrana

## Izgled i položaj
- Dostavljeni snimak proizvoda dodati neposredno iznad „Kako naručiti“.
- Jedna sekcija preko cele širine i visine ekrana: pakovanje LAĆE je centralni vizuelni element, bez okvira ili kartice oko snimka.
- Na računaru odvojene oznake veličina sa strane, bez prekrivanja pakovanja. Na telefonu oznake rasporediti ispod centralnog proizvoda, unutar iste sekcije.
- Zadržati tamnozelenu pozadinu, svetao tekst i diskretne zlatne detalje.

## Raspoložive veličine
- **S:** manje od 53 g.
- **M:** 53–63 g, odnosno od 53 do manje od 63 g.
- **L:** 63–73 g, odnosno od 63 do manje od 73 g.
- **XL:** 73 g i više.
- Ovo su težinske klase jaja; svaka dobija zasebnu oznaku. Broj komada i druge vrste pakovanja ne dopisivati bez potvrde.

## Kretanje i zaštita
- Skrol upravlja snimkom napred i nazad, kao kod prethodnih snimaka; bez automatskog puštanja ili novog loadera.
- Pripremiti lake kadrove i ograničiti broj dekodiranih ploča u memoriji.
- Pri smanjenim animacijama prikazati statičan kadar sa mogućnošću ručnog puštanja.
- Početna, „O nama“, navigacija i kontakt forma ostaju nepromenjeni. Bez objavljivanja.

## Tehnički opseg
- Odvojena komponenta i stilovi za video proizvoda, uz isti provereni princip kao na „O nama“, bez refaktorisanja postojećih snimaka.
- Težinske klase u malom zasebnom modulu, sa testovima graničnih vrednosti 53, 63 i 73 g.

## Provera prihvatanja
- Sekcija stoji tačno pre naručivanja; svih četiri veličine čitljive i međusobno odvojene.
- Početni, srednji i završni kadar prate skrol i vraćanje unazad.
- Proveriti računar i širine 320/390 px, odsustvo prelivanja, smanjene animacije i prikaz originalnog pakovanja bez prekrivanja oznakama.
- Pokrenuti testove i proveriti automatsku proveru projekta.