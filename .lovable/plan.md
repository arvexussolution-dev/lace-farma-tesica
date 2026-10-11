# LAĆE — Faza 4: cinematic scroll priča

## Cilj
Početnu stranicu otvoriti kontrolisanim učitavanjem, zatim kroz četiri dostavljena snimka napraviti jednu neprekinutu scroll-priču. Posle završnog kadra korisnik prirodno nastavlja na postojeću sekciju distribucije sa zlatnom 3D mapom.

Pregled materijala je potvrdio da su sva četiri snimka usklađena: 1280×720, H.264, 24 fps, ukupno oko 20 sekundi. Stvarni sadržaj je:
- snimak 1: jaje puca i pile izlazi;
- snimak 2: pile stoji i upoznaje prostor;
- snimak 3: pile kljucka, kreće se i kadar prelazi ka farmi;
- snimak 4: prilaz i eksterijer farme u Tešici.

Zato će tekst pratiti stvarne kadrove, kako je potvrđeno, umesto ranije predloženih poruka o nosiljama, sortirnici i hladnjači koje ovi snimci ne prikazuju.

## 1. Učitavanje i cinematic reveal
- Prvi ekran je tamnozelena brend površina sa stilizovanim jajetom koje se blago njiše levo-desno.
- Prikazati stvarni procenat pripreme frejmova od 0 do 100, ne simulirani brojač.
- Čim je osnovni skup frejmova spreman, omogućiti jasan i gladak reveal: tamna maska se povlači, jaje se smiruje, a prvi kadar sekvence preuzima ceo ekran.
- Sprečiti beskonačno čekanje: ako deo materijala ne uspe da se učita, prikazati bezbedan prvi kadar i nastaviti sa postepenim učitavanjem.
- Loader se prikazuje samo za ovu početnu sekvencu, ne pri svakom prelasku na druge stranice sajta.

## 2. Canvas scroll sekvenca
- Četiri videa pretvoriti u optimizovane sekvence slika, povezane kao jedna priča bez vidljivih prekida.
- Koristiti dva prilagođena seta: manji za telefone i puniji za tablet/desktop; izabrati kvalitet i broj frejmova nakon merenja da pokret ostane gladak bez nepotrebnog prenosa podataka.
- Canvas ostaje sticky u vidljivom delu ekrana, a napredovanje skrola određuje prikazani frejm. Dodati blago ublažavanje praćenja skrola da točkić, trackpad i prst ne proizvode trzaje.
- Kadar koristiti kao `cover`, sa kontrolisanim fokusom motiva na telefonu da jaje, pile i prilaz farmi ne budu odsečeni.
- Rezervisati stabilnu visinu sekvence unapred kako se sadržaj ne bi pomerao tokom učitavanja.
- Sekvenca je bez zvuka; korisnik kontroliše tempo isključivo skrolom.

## 3. Tekst koji prati stvarne snimke
Tekstovi će ulaziti i izlaziti u jasno odvojenim delovima sekvence, sa dovoljno kontrasta i kratkim zadržavanjem:

1. **Snimak 1:** „Svaki početak nosi novu priču.“
2. **Snimak 2:** „Prvi koraci počinju pažnjom.“
3. **Snimak 3:** „Briga raste iz dana u dan.“
4. **Snimak 4:** „U Tešici, tradicija i posvećenost od 2004. godine.“

Na završnom kadru prikazati LAĆE identitet i diskretan signal za nastavak skrola. Tekst ostaje na srpskom, latinicom i u postojećoj geometrijskoj tipografiji.

## 4. Nastavak početne stranice
- Novi scroll uvod zamenjuje sadašnji fotografski hero i uvodne sekcije pre distribucije, da se ista priča ne ponavlja odmah ispod videa.
- Po izlasku iz četvrtog snimka sticky ponašanje se završava bez skoka i otvara se postojeća sekcija „Isporuka jaja širom Srbije“ sa zlatnom mapom.
- Zadržati mapu, tradiciju, iskustva kupaca, FAQ i kontakt deo koji slede.
- Navigacija ostaje dostupna i funkcionalna; njen kontrast će se prilagoditi video pozadini bez promene postojećih linkova.

## 5. Pristupačnost i slabiji uređaji
- Za `prefers-reduced-motion` ne koristiti dugu scroll animaciju: prikazati miran završni kadar sa ključnim tekstom i direktan nastavak na mapu.
- Ako Canvas ili potrebne mogućnosti nisu dostupne, prikazati statički poster umesto praznog ekrana.
- Obezbediti da sav tekst postoji u HTML-u, ne kao deo slike, radi čitača ekrana i pretraživača.
- Loader neće zaključati stranicu duže nego što je potrebno; korisnik dobija upotrebljiv sadržaj i pri sporijoj vezi.

## 6. Tehničke oblasti
- Dodati fokusiranu komponentu za loader i komponentu za scroll sekvencu; početna samo raspoređuje sekvencu i postojeće donje sekcije.
- Generisane slike neće ostati kao stotine velikih fajlova u repozitorijumu: optimizovani setovi se smeštaju kao aplikacioni medijski materijal i pozivaju kroz manifest.
- Učitavanje ide po prioritetima: prvi kadar i neposredni sledeći frejmovi, zatim ostatak sekvence; dekodirane slike se ponovo koriste bez kreiranja novih objekata pri svakom skrolu.
- Po završetku zabeležiti pravilo o responsive frame sekvencama u tehničkim pravilima projekta i ažurirati roadmap.

## 7. Kriterijumi prihvatanja
| Oblast | Prihvatljivo kada | Provera |
|---|---|---|
| Loader | Jaje se njiše, procenat prati stvarno učitavanje i završava na 100% | Učitavanje sa praznim kešom i usporenom mrežom |
| Reveal | Prelaz sa loadera na prvi kadar nema belog blica ni promene rasporeda | Snimak toka od otvaranja do prvog skrola |
| Scroll | Skrol/prst neposredno i glatko pomeraju kadar kroz sva četiri snimka | Točkić, trackpad i touch na realnim širinama |
| Priča | Tekst 1–4 pojavljuje se uz odgovarajuće stvarne kadrove | Provera početka, sredine i kraja svake faze |
| Nastavak | Posle četvrtog snimka stranica bez skoka prelazi na zlatnu mapu | Skrol kroz ceo uvod do distribucije |
| Mobilni prikaz | Motiv i tekst ostaju čitljivi bez horizontalnog prelivanja | 320, 390, 768, 1024 i 1280 px |
| Performanse | Nema dugih blokada glavne niti ni ponovnog dekodiranja pri svakom frejmu | Merenje učitavanja, mreže i animacije sa praznim i toplim kešom |
| Pristupačnost | Smanjene animacije daju miran uvod; tastatura i navigacija ostaju dostupne | Sistem reduced-motion, tastatura i čitačka struktura |
| Stabilnost | Nema grešaka pri učitavanju, skrolu i prelasku na ostale stranice | Automatske provere, browser konzola i kompletan početni tok |

## Van obima
- Ne menjati mapu, podstranice, bazu, obrazac, dozvole ni sadržaj politike privatnosti.
- Ne tvrditi da snimci 1–3 prikazuju komercijalnu proizvodnju, sortiranje ili hladnjaču.
- Slanje kontakt forme ostaje u postojećem statusu dok se ne potvrde otvorene pravne stavke.
