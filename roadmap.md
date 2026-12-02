# LAĆE — fazni razvoj
## Samostalan hosting na Vercel-u
- [x] Preneti 119 korišćenih originalnih medija u public, proveriti njihove SHA-256 otiske i ukloniti runtime zavisnost od Lovable asset proxy-ja; devet težina fontova takođe se služi lokalno.
- [x] Pripremiti Vercel Nitro preset, vercel.json i uputstvo za hosting u README-u; stvarni Vercel deployment nije pokrenut niti potvrđen.
- [x] Proveriti svih 119 lokalnih URL-ova, desktop/mobilne sekvence i povratni skrol na 1440/390 px, sedam stranica, galeriju i sva tri video fallback-a uz blokiran proxy; 42 testa i automatska provera projekta prolaze, bez pageerror grešaka.
## Završno poliranje navigacije i informacija
- [x] Ukloniti liniju ispod snimka proizvoda i omekšati ivice dugmeta u navigaciji.
- [x] Uvesti skrivanje navigacije naniže i vraćanje naviše uz očuvane početne uslove i pristupačnost.
- [x] Selektivno istaći potvrđene ključne informacije i uskladiti postojeće animacije bez dupliranja.
- [x] Proveriti stranice, skrol, meni, tastaturu, mobilni prikaz i očuvan početak — 320/390/768/1024/1440 px, 38 testova, lint i automatska provera uspešni; bez runtime grešaka, zaštićeni fajlovi i CSS identični.
## Snimak distribucije
- [x] Uklopiti fullscreen scroll snimak hladnjače sa kratkim tekstom o čuvanju i svežini, bez menjanja mape i drugih snimaka.
- [x] Proveriti 1337/390/320 px, skrol unazad i smanjene animacije; bez grešaka i prelivanja, 32 testa i lint komponente prolaze.
## Poliranje snimka proizvoda
- [x] Ukloniti bočne trake, uskladiti narandžasto isticanje klasa sa skrolom i animirati naslov.
- [x] Proveriti prikaz 1337/390 px, sve klase i povratni skrol, smanjene animacije; 32 testa i lint prolaze, početak nije menjan.
## Proizvodi — video i težinske klase
- [x] Dodati fullscreen scroll snimak iznad „Kako naručiti“, bez menjanja drugih snimaka.
- [x] Prikazati odvojene raspoložive klase S/M/L/XL sa potvrđenim granicama težine.
- [x] Proveriti skrol napred/nazad, mobilni prikaz, smanjene animacije i granice klasa.
## Video na stranici O nama i povratak na vrh
- [x] Prikazivati dugme tek posle približno trećine skrola stranice, uz blag prelaz.
- [x] Uklopiti dostavljeni snimak hangara i mehanizacije kao zasebnu scroll-driven sekciju na O nama, bez menjanja početne.
- [x] Proveriti skrol napred/nazad, telefon, reduced-motion i očuvan početak.
## Završni QA — zamrznut početak, bez objavljivanja
- [x] Proveriti i minimalno doterati geometriju galerije, četiri poglavlja, svih osam slika i povratni skrol.
- [x] Proveriti i popraviti stvarne lifecycle/resize/reduced-motion greške postojećeg sistema animacija.
- [x] Proveriti postojeću tradiciju, mapu, CTA, meni, rute i prikaz 320/390/768/1024/1440.
- [x] Pokrenuti dostupne provere i potvrditi nepromenjene zaštićene fajlove i CSS početka.

- [x] Postaviti brend tokene i tipografiju.
- [x] Izraditi fiksnu navigaciju i pristupačan mobilni meni.
- [x] Izraditi footer i minimalne stranice za sve linkove.
- [x] Proveriti stranice, B2B tok, mobilni meni i prikaz.
- [x] Zabeležiti strukturu i preostale materijale.

## Materijali koji čekaju korisnika
- [x] Originalni logotip i fotografije — dostavljeni za drugu fazu.
- [x] Potvrđeni telefon i imejl za veleprodaju — dostavljeni za drugu fazu.

## Faza 2
- [x] Odobriti plan druge faze.
- [x] Ugraditi originalni logotip, favicon, fotografije i stvarne kontakte.
- [x] Izraditi početnu sa sekcijama iz dokumenta, brojačima, recenzijama i FAQ-om.
- [x] Zameniti mapu dostavljenim zlatnim reljefom, dodati interaktivne gradove, istaknuti Tešicu i povezati izbor sa obrascem.
- [x] Pripremiti privatnu tabelu contact_submissions, server prijema i validaciju; RLS uključen, posetiocima bez pristupa.
- [ ] Aktivirati i proveriti čuvanje upita kroz UI — blokirano: dostavljena politika je nacrt; vlasnik treba da potvrdi rukovaoca, rokove čuvanja i ostale označene pravne stavke.
- [ ] Imejl obaveštenja vlasniku — blokirano: nema verifikovanog domena za slanje; zahtevaju plaćeni plan, sopstveni domen i zaseban zahtev za uključivanje.
- [x] Proveriti sadržaj, korisnički tok i mobilni prikaz.

## Faza 3
- [x] Razraditi O nama, Proizvodnja, Proizvodi, Distribucija i Galerija od potvrđenog teksta i fotografija.
- [ ] Tačni tipovi pakovanja na stranici Proizvodi — čeka potvrdu vlasnika.
- [x] Dodati /politika-privatnosti sa kompletnim dostavljenim tekstom, povezati saglasnost i footer.

## Faza 4
- [x] Olakšati paket: desktop 3,29 MB, mobilni 1,79 MB (zajedno 5,08 MB); keš izmeren na najviše tri dekodirane ploče (~50 MB desktop), produžen skrol 1050svh/900svh. Proverena četiri poglavlja na DPR 1/2, loader 100%, skrivena početna navigacija i prelaz na mapu; 26 testova prolazi. Kompromis: manja izvorna oštrina, performanse zavise od uređaja.
- [x] Obnoviti desktop kadrove u 1280×720 sa WebP kvalitetom 96 i DPR Canvas prikazom; provereni svih 13 slika, loader i četiri poglavlja na DPR 1 i 2, bez grešaka; 24 testa prolaze. Desktop paket ~20,7 MB; veći prenos i memorija ostaju cena izvorne rezolucije.
- [x] Ukloniti belu podlogu logotipa u navigaciji i prikazati navigaciju na početnoj tek pri skrolovanju; pregledan logo, proveren prikaz nakon skrola i B2B link bez grešaka.
- [x] Doraditi loader: žuto punjenje jajeta, umeren rast 1–100% i skrivena navigacija; proveren rast procenta, otkrivanje navigacije i prikaz bez grešaka.
- [x] Pripremiti četiri dostavljena snimka kao optimizovanu desktop i mobilnu Canvas sekvencu.
- [x] Dodati loader sa jajetom, stvarnim progresom i cinematic reveal prelazom.
- [x] Povezati skrol sa frejmovima i tekstovima koji prate stvarni sadržaj snimaka.
- [x] Nastaviti početnu direktno na postojeću zlatnu mapu i obezbediti reduced-motion rezervni prikaz.
- [x] Proveriti kompletan scroll tok, performanse i prikaz na telefonu i računaru.

## Faza 5
- [x] Zameniti posebnu stranicu galerije premium Coverflow sekcijom posle mape na početnoj.
- [x] Ukloniti galeriju iz navigacije i omogućiti mobilni swipe bez zaključavanja vertikalnog skrola.
- [x] Proveriti desktop skrol, mobilni swipe, reduced-motion i prikaz na 320–1280 px.
- [x] Promeniti B2B CTA u „Kontaktirajte nas“, očistiti footer logo, zameniti jaje u loaderu logotipom koji se puni bojom i dodati prikaz galerijske fotografije preko celog ekrana.

## Provereno
- Sedam testova za svih sedam javnih stranica uspešno.
- Browser: B2B vodi na Kontakt; mobilni meni radi, izbor zatvara panel, Escape vraća fokus.
- Prikaz bez vodoravnog prelivanja na širinama 320, 390, 768, 1024 i 1280; pregledane slike desktopa, mobilnog menija i footera.
- Svaka stranica ima zasebne metapodatke; nema prijavljenih runtime grešaka; automatska provera projekta uspešna.

## Provera druge faze
- Svi originalni materijali se učitavaju; mapa osvetljava grad i izbor Niša popunjava obrazac.
- Širine 320/390/768/1024/1280 bez horizontalnog prelivanja; FAQ, mobilni meni i linkovi politike provereni u pregledaču.
- Politika: 15 javnih sekcija, dve tabele; interne napomene nisu prikazane, nacrt jasno označen.
- Testirana obavezna/opciona polja, učestalosti, telefon, email, honeypot i saglasnost; slanje ostaje isključeno i na serveru.
- Automatizovane provere uspešne. Slanje/čitanje probnog upita i imejl nisu provereni jer unos još nije aktivan.
