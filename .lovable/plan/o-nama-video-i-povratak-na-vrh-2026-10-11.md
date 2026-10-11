# O nama — video i povratak na vrh

## 1. Dugme za povratak na vrh
- Umesto sadašnjih 640 px, dugme se pojavljuje tek nakon približno jedne trećine ukupnog dostupnog skrola svake stranice.
- Blago pojavljivanje i povlačenje kada se korisnik vrati iznad tog praga; nema stalno vidljivog dugmeta.
- Zadržati položaj u donjem desnom uglu i glatko vraćanje na početak. „Nije fiksno“ tumačim kao promenljiv prag pojavljivanja prema dužini stranice, ne uklanjanje dugmeta iz ugla.

**Provera:** dugme skriveno na 25% skrola, vidljivo na 40%; klik vraća na vrh. Prag se prilagođava promeni visine stranice.

## 2. Video na stranici O nama
- Dostavljeni snimak traje oko četiri sekunde, u rezoluciji 1280×720, i prikazuje hangar i mehanizaciju.
- Dodati zasebnu sekciju posle podataka o farmi, pre postojećih fotografija: tu prirodno nastavlja tekst „Tradicija koja se razvija“.
- Snimak prati skrol napred i nazad, bez automatskog smenjivanja, zvuka ili novog uvodnog ekrana.
- Kadar ostaje pregledan, sa diskretnim prelazom u tamnozelenu pozadinu; bez novih poslovnih tvrdnji ili teksta preko mehanizacije.
- Na telefonu očuvati normalno vertikalno skrolovanje; kod smanjenih animacija prikazati statičan kadar i omogućiti ručno puštanje snimka.

**Provera:** video se prikazuje, početak/sredina/kraj prate skrol i vraćaju se unazad; proveriti računar i telefon, promenu širine, režim smanjenog kretanja i greške u prikazu.

## Tehnički opseg i zaštita
- Izolovana komponenta za O nama i zasebna pravila izgleda; optimizovani kadrovi preko postojećeg sistema medijskih fajlova, bez povezivanja sa kontrolerom početne.
- Izmene dugmeta uz mali test za prag od jedne trećine.
- Početni hero, logo-loader, uvodni snimci, njihove datoteke, CSS i ritam skrola ostaju identični.
- Kontakt forma i ostale sekcije ostaju nepromenjene. Bez objavljivanja; projekat ostaje privatan.