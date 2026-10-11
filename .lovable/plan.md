# LAĆE — pažljivo završno poliranje

## 1. Prelaz i dugme
- Ukloniti samo tanku liniju između snimka proizvoda i dela „Kako naručiti“. Postojeći meki prelaz boja i razmaci ostaju.
- Omekšati uglove dugmeta „Kontaktirajte nas“ u navigaciji u okviru postojećeg dizajna, uz očuvane dimenzije, boju, strelicu i animaciju teksta.

**Prihvatljivo kada:** linija nije vidljiva, dugme deluje prirodnije, bez pomeranja okolnih elemenata.

## 2. Navigacija koja prati smer skrola
- Navigacija se blago povlači pri skrolovanju naniže, a vraća nakon kratkog namernog skrola naviše, bez treperenja na sitnim pomeranjima.
- Na podstranicama ostaje vidljiva pri otvaranju i na vrhu stranice. Na početnoj ostaju očuvani postojeći početni uslovi skrivanja i loader.
- Dok je mobilni meni otvoren ili je fokus tastature u navigaciji, ona se neće sakriti.

**Prihvatljivo kada:** ponašanje radi u oba smera, meni i linkovi rade, tastatura ne ostaje u skrivenoj navigaciji.

## 3. Ključne informacije kroz sajt
- Pregledati početnu posle uvodnih snimaka i stranice O nama, Proizvodnja, Proizvodi, Distribucija i Kontakt.
- Selektivno naglasiti postojeće potvrđene informacije: porodično iskustvo, kapacitet farme, sortiranje i pakovanje, čuvanje u hladnjači, sopstveni vozni park, teritoriju isporuke i kontakt za dogovor.
- Koristiti narandžasti akcenat i umereno veću težinu slova; veći font samo za već izdvojene brojčane podatke. Ne povećavati pojedinačne reči u običnim pasusima ako to remeti čitanje.
- Sačuvati sve tekstove i činjenice; bez novih tvrdnji, naglašavanja svakog pasusa ili izmena pravnog teksta.
- Za bitne naslove koji još nemaju animaciju koristiti postojeći sistem otkrivanja redova. Ne dodavati zasebne animacije naglašenim rečima unutar već animiranog teksta.

**Prihvatljivo kada:** ključne informacije se lako uočavaju, pasusi ostaju čitljivi i nijedan naslov nema dvostruku animaciju.

## Zaštita postojećeg rada
- Početni hero, snimci, kadrovi, loader, tekstovi i ritam uvodne priče ostaju identični. Menja se samo izričito traženo ponašanje zajedničke navigacije.
- Galerija, sva tri snimka na podstranicama, mapa, kontakt forma i pravne zaštite ostaju funkcionalno nepromenjeni.
- Projekat ostaje privatan; ništa se ne objavljuje.

## Tehnički pristup
- Male lokalne izmene postojećih stranica i navigacije; bez novog paralelnog sistema animacija i širokog refaktora.
- Smer skrola obrađivati uz mali prag promene smera i očuvanje postojećeg CSS prelaza navigacije.
- Naglašavanje kroz semantičke elemente i postojeće tokene boja; ne menjati HTML tekst nakon prikaza stranice.
- Dodati mali test pravila za smer skrola i zaštitu otvorenog menija/fokusa. Pre i posle izmena uporediti zaštićene fajlove i CSS uvoda.

## Završna provera
- Pregled na 320, 390, 768, 1024 i 1440 px: čitljivost, prelom teksta, bez vodoravnog prelivanja.
- Proveriti smer skrola, povratak na vrh, mobilni meni, Tab fokus, CTA linkove i prelazak između stranica.
- Proveriti postojeće animacije, smanjeno kretanje i odsustvo skrivenog teksta.
- Pokrenuti testove, proveru izmenjenih fajlova i rezultate automatske provere projekta; prijaviti šta je stvarno provereno.