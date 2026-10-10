# LAĆE — plan prve faze i vizuelni pravac

## Cilj i granice prve faze
Postaviti prepoznatljiv tamni vizuelni identitet, fiksnu navigaciju i monumentalan footer. Ne graditi sada kompletnu početnu, proizvode, mapu distribucije niti slanje upita.

Priloženi dokument je pročitan, uključujući ograničenja i zahtev za odobrenje pre implementacije. Trenutno je dostupan samo tekst zahteva: originalni logotip, fotografije i kontakti nisu priloženi. Njihovo odsustvo ne blokira boje i navigaciju, ali ograničava završni prikaz brenda i kontakta.

## 1. Vizuelni pravac
- **Dark cinematic premium:** duboka zelena pozadina, prostrane kompozicije, tanke razdelne linije i snažna tipografija. Ozbiljan prehrambeni brend, bez dekorativnih kartica i generičkog SaaS izgleda.
- **Brend u prvom planu:** naziv LAĆE jasno vidljiv; dok se ne dostavi originalni logotip, koristiti isključivo običan tipografski naziv, ne izmišljeni znak.
- **Fotografije kao glavni vizuelni sadržaj:** originalna farma i proizvodi, bez videa i bez generisanih zamena. Tamnjenje samo koliko je potrebno za čitljivost.
- **Akcenat sa namerom:** narandžasta na glavnom pozivu za saradnju i malim oznakama; krem za retke kontrastne površine. Time se čuva premium karakter umesto jednoličnog tamnog prikaza.

## 2. Dizajn sistem
| Uloga | Vrednost | Primena |
|---|---|---|
| Osnovna pozadina | #08130D | Osnova stranica i footer |
| Izdignuta površina | #112219 | Navigacija i otvoreni mobilni meni |
| Primarni akcenat | #E87A1E | B2B dugme, fokus i odabrani detalji |
| Svetla površina | #F4EFEA | Povremeni svetli akcenti u narednim fazama |
| Glavni tekst | #F5F7F5 | Naslovi i osnovni tekst |

Boje prevesti u semantičke OKLCH tokene; sekundarni tekst i linije izvesti iz brend palete uz proveru kontrasta. Tamna tema je podrazumevana, bez nepotrebnog prekidača teme.

**Predlog tipografije:** Manrope za elegantne geometrijske naslove, DM Sans za kraći tekst i navigaciju; obe podržavaju srpsku latinicu. Veliki naslovi, uredan prored, bez negativnog razmaka slova. Mobilne veličine definisati zasebno, ne proporcionalno širini ekrana.

**Kontrole:** jasna dugmad, tanki obrubi, uglovi do 8 px, vidljiv fokus i dovoljno velike dodirne površine.

## 3. Fiksna navigacija
- Levo LAĆE, u sredini Početna, O nama, Proizvodnja, Proizvodi, Distribucija, Galerija, Kontakt.
- Desno naglašeno dugme **B2B upit**, koje vodi na Kontakt; u ovoj fazi ne obećava slanje poruke.
- Diskretna tamnozelena površina sa tankom donjom linijom, čitljiva i iznad budućih fotografija.
- Aktivna stranica jasno označena. Fiksna navigacija ne prekriva naslov ni sadržaj.
- Na užim ekranima naziv, B2B poziv i ikonica menija; linkovi u pristupačnom panelu. Zatvaranje izborom linka i tasterom Escape, ispravno upravljanje fokusom.

## 4. Monumentalan footer
- Gornji red: kratak poziv za poslovnu saradnju i link **B2B upit**.
- Informativna mreža: **Tešica, Srbija**; brzi linkovi; **Veleprodaja** sa potvrđenim telefonom i imejlom kada budu dostavljeni.
- Bez lažnih kontakt podataka i neaktivnih ikonica. Dok kontakt nije dostavljen, zadržati link ka Kontakt stranici i jasno naznačiti da kontakt podaci još nisu objavljeni.
- Veliki tipografski naziv **LAĆE** kroz širinu donjeg dela, bez deformisanja originalnog logotipa kada stigne.
- Obaveštenje o poreklu, zasnovano samo na potvrđenom: **Farma LAĆE · Tešica, Srbija · Proizvodnja konzumnih jaja.** Bez tvrdnji o sertifikatima, organskom uzgoju ili poreklu hrane za nosilje.
- Mobilno: uredno slaganje kolona, bez vodoravnog skrolovanja i preklapanja.

## 5. Stranice i struktura
Sve stavke navigacije dobijaju zasebne adrese: `/`, `/o-nama`, `/proizvodnja`, `/proizvodi`, `/distribucija`, `/galerija`, `/kontakt`.

U prvoj fazi napraviti samo minimalne, brendirane okvire ovih stranica sa naslovom i dostupnim potvrđenim sadržajem, tako da nema pokvarenih linkova. Ne pisati izmišljene poslovne detalje niti izrađivati kompletne sekcije. Početna zamenjuje postojeći prazan početni ekran i omogućava pregled navigacije i footera.

### Predlog narednih faza — nije deo sadašnje implementacije
**Početna, sekciju po sekciju:**
1. Visoka fotografija stvarne farme, veliko LAĆE i kratko „Konzumna jaja iz Tešice“, sa naznakom naredne sekcije pri dnu ekrana.
2. Priča o farmi kroz kratak potvrđeni tekst i dokumentarnu fotografiju.
3. Interaktivna prezentacija jajeta jednostavnim pomeranjem i promenom detalja; bez nepotrebnog 3D prikaza.
4. Kapacitet „Preko 50.000 kokošaka nosilja“, uz autentične fotografije proizvodnje; bez izmišljenog dnevnog učinka.
5. Proizvodi sa originalnim pakovanjima i potvrđenim klasama i veličinama.
6. Mapa distribucije tek po dostavljanju stvarnih zona i partnera; ne označavati celu Srbiju kao pokrivenu bez potvrde.
7. Poziv za saradnju i zajednički footer.

**O nama:** priča, lokacija, ljudi i fotografije. **Proizvodnja:** potvrđeni proces i kapaciteti. **Proizvodi:** potvrđeni asortiman i pakovanja. **Distribucija:** stvarna pokrivenost i uslovi saradnje. **Galerija:** originalne fotografije sa pregledom. **Kontakt:** potvrđeni kontakti, lokacija i eventualni obrazac u zasebnoj fazi.

## 6. Animacije i mobilni prikaz
- Prva faza: samo kratki CSS prelazi na linkovima, dugmetu i meniju; bez GSAP-a.
- Kasnije: GSAP/ScrollTrigger za kontrolisano otkrivanje fotografija i pojedinih naslova; blag parallax samo na velikim ekranima.
- Bez dugog zaključavanja skrolovanja, automatskog videa i efekata koji ometaju čitanje.
- Poštovati `prefers-reduced-motion`. Mobilno izostaviti parallax i teške efekte, koristiti manje fotografije i odloženo učitavanje ispod prvog ekrana.

## 7. Tehničke oblasti prve faze
- Zadržati TanStack Start i postojeće UI komponente.
- `src/styles.css`: semantički brend tokeni, tipografija, osnovna tamna tema.
- Zajedničke komponente: naziv brenda, Navbar, mobilni meni i Footer; jedinstven izvor navigacionih stavki.
- `src/routes/__root.tsx`: zajednički raspored oko postojećeg Outlet-a, fontovi i srpski jezik dokumenta.
- Sadržajne rute: zaseban naslov, opis i društveni metapodaci za svaku stranicu; bez relativnih ili izmišljenih slika za deljenje.
- Originalne fotografije i logotip po prijemu čuvati kroz Lovable Assets.
- Nema promena prijave, baze, dozvola, plaćanja ni povezivanja Cloud-a u prvoj fazi.

## 8. Kriterijumi prihvatanja i provere
| Korak | Prihvatljivo kada | Provera |
|---|---|---|
| Dizajn sistem | Koriste se zadate boje, čitljiva tipografija i tamna tema | Pregled tokena, kontrasta i prikaza |
| Navigacija | Svih sedam linkova i B2B poziv vode na postojeće stranice | Otvaranje svake stranice, aktivna stavka i provera da naslov nije prekriven |
| Mobilni meni | Otvara se, zatvara i može koristiti tastaturom | Dodirne kontrole, Escape, fokus i izbor linka |
| Footer | Lokacija i poreklo tačni, nema izmišljenih kontakata | Pregled sadržaja i svih linkova |
| Stabilnost | Nema praznog početnog ekrana, grešaka ni prelivanja sadržaja | Automatska provera projekta i pregled u browseru na širokom i uskom ekranu |

Posle implementacije kratko navesti promenjene oblasti, konkretne provere i preostala ograničenja.

## 9. Potrebni materijali i dalji razvoj
**Za dovršetak prve faze:** originalni logotip, telefon i imejl za veleprodaju; potvrda punog naziva firme ako treba da bude prikazan.

**Za naredne faze:** široka fotografija farme za prvi ekran, fotografije nosilja i proizvodnje, detalji jaja, pakovanja i transporta, potvrđen asortiman i distribucija, priča o farmi i samo stvarni sertifikati ako postoje.

**Faze:** 1) dizajn sistem, navigacija i footer; 2) fotografska početna; 3) ostale sadržajne stranice; 4) potvrđena distribucija i kontakt tok; 5) završna provera performansi, pristupačnosti i mobilnog prikaza.

**Preostala ograničenja:** bez originalnih materijala ne može se verifikovati završni fotografski utisak ni originalni logotip; bez kontakata B2B poziv služi samo za odlazak na Kontakt stranicu. Implementacija počinje nakon odobrenja ovog plana.