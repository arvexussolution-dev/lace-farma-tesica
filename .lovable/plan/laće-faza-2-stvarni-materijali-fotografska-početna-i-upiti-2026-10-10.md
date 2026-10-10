# LAĆE — Faza 2: stvarni materijali, fotografska početna i upiti

## Obim
Ugraditi originalni logotip i kontakte, izraditi tražene sekcije početne iz dokumenta `lace-sadrzaj-seo.md` i omogućiti stvarno čuvanje upita. Zadržati sedam postojećih adresa, tamnozeleni dizajn sistem, Manrope/DM Sans i zajedničku navigaciju i footer. Nema širokog redizajna ostalih stranica, novog korisničkog naloga, administrativnog panela ni objavljivanja sajta u ovoj fazi.

## 1. Logotip, fotografije i kontakti
- Originalni SVG u navigaciji, mobilnom meniju i footeru, bez promene boja i proporcija. Zadržati veliki tipografski naziv u footeru kao dopunski brend element, ne kao zamenu logotipa.
- Proveriti čitljivost zelenih delova logotipa na tamnoj podlozi; po potrebi koristiti malu krem podlogu samo iza znaka.
- Isti originalni SVG postaviti kao favicon; ukloniti postojeću generičku ikonicu.
- Fotografije optimizovati u WebP i čuvati kroz Lovable Assets; definisati dimenzije i odloženo učitavanje ispod prvog ekrana.
- Telefon `060 463 1539` svuda povezati na `tel:+381604631539`; imejl na `mailto:zivinarskafarmalace@gmail.com`.
- U footer i Kontakt uneti celu adresu: Vuka Karadžića bb, 18212 Tešica, Opština Aleksinac, Nišavski okrug, Srbija. U navigaciji prikazati poziv i B2B upit; u mobilnom meniju i imejl/adresu bez zagušivanja glavnog reda.

**Prihvatljivo kada:** originalni znak je čitljiv, nije deformisan, favicon radi i nema starih poruka da kontakti nisu dostupni.
**Provera:** prikaz na širokom i uskom ekranu, učitavanje svih slika, kontrola telefonskih i imejl linkova.

## 2. Početna — kompozicija i sadržaj
### Prvi ekran
Originalna fotografija prilaza farmi preko širine ekrana, kontrolisano tamnjenje za čitljivost, jasno vidljiv naziv LAĆE i tačan H1 **„Sveža jaja iz pažljivo vođene proizvodnje“**. Podnaslov i dva CTA-a preuzeti iz dokumenta. Primarni vodi na obrazac, sekundarni poziva telefon. Visina ostavlja vidljivu naznaku sledeće sekcije i na mobilnom; bez zamenskih fotografija ili videa.

Ispod fotografije stabilna traka sa brojačima: **50.000+**, **20+**, **Novi Sad → Vranje**. Animirati brojeve pri prvom ulasku u vidno polje; završne vrednosti ostaju dostupne i bez animacije.

### Kako nastaje jaje sa naše farme
Pet faza i njihov tačan tekst iz dokumenta. Na većim ekranima fotografija i kratka priča menjaju se tokom prirodnog skrolovanja, bez zaključavanja skrola; mobilno faze idu redom.

Materijale koristiti po onome što zaista prikazuju: prilaz za kontekst lokacije, silose za ishranu, sortirnicu/pakericu/hladnjaču za pakovanje, kombi za isporuku. Nisu dostavljene fotografije jednodnevnih pilića ili nosilja: ne predstavljati pakericu kao uzgoj; za prve dve faze koristiti opšti pogled farme ili tekstualni prikaz, bez netačnih opisa fotografija.

### Sistem rada
Tri unframed/repeated stavke do 8 px zaobljenja: Higijena i održavanje, Kontrolisana ishrana, Solarna energija, sa tačnim tekstom. Solarna energija može biti predstavljena ikonicom jer nije dostavljena fotografija panela; ne koristiti netačnu fotografiju kao dokaz.

### Logistika
„Od hladnjače do vašeg magacina“ i „Sopstvena logistika“, sa fotografijama hladnjače, otpreme, kombija i mehanizacije. Nema novih garancija rokova ili temperaturnih specifikacija.

### Distribucija
Stilizovana SVG mapa Srbije, kako izričito predviđa dostavljeni dokument, sa devet traženih čvorišta i posebno označenom Tešicom. Kontrolisano otkrivanje tačaka i čitljive oznake; izbor čvorišta može popuniti mesto isporuke u obrascu.

Mapa pokazuje čvorišta, ne garantuje pokrivenost svake adrese. CTA **„Proverite isporuku za vašu lokaciju“** vodi na obrazac. Nema Google Maps povezivanja ni dodatnog troška za ovaj ilustrativni prikaz; precizna kontakt mapa nije deo sadašnjeg obima jer koordinate nisu potvrđene.

### Porodična tradicija
Naslov **„Dvadeset godina porodičnog iskustva u živinarstvu“** i tekst iz dokumenta, uz originalnu fotografiju farme. Ne izmišljati datum osnivanja niti članove porodice.

### Iskustva kupaca i FAQ
Tri izjave i imena iz dokumenta — korisnik je potvrdio saglasnost svih troje. Ne prikazivati Google ocenu, broj recenzija ili `aggregateRating` bez provere.

FAQ akordeon sa šest pitanja koja nisu označena `[POTVRDITI]`. Izostaviti nepotvrđene tipove poslovnih kupaca, minimum porudžbine i rok odgovora.

### Kontakt
Naslov, uvod, stvarni kontakti i obrazac sa tačnim poljima i opcijama iz dokumenta. Isti obrazac i kontakt blok koristiti na postojećoj Kontakt stranici; B2B pozivi iz navigacije i footera vode na njega.

**Prihvatljivo kada:** sve tražene sekcije su prisutne, tekst i poslovne vrednosti odgovaraju dokumentu, fotografije nisu pogrešno označene i nijedna nepotvrđena tvrdnja nije objavljena.
**Provera:** pregled sekcija i slika, provera konačnih brojeva, izbor čvorišta, FAQ, primarni/sekundarni CTA i smanjene animacije.

## 3. Obrazac koji stvarno prima upite
- Aktivirati Lovable Cloud za čuvanje upita; nema lažne potvrde niti slanja samo u pregledač.
- Polja: ime/firma, telefon, mesto, količina i učestalost obavezni; imejl i poruka opcioni.
- Učestalost: Jednokratno, Nedeljno, Dva puta nedeljno, Mesečno, Dogovorno.
- Zod validacija u pregledaču i na serveru, ograničenja dužine, honeypot, saglasnost za obradu podataka i jasna stanja slanja, uspeha i greške.
- Čuvati jednu privatnu evidenciju po uspešnom upitu. Posetioci ne mogu čitati, menjati ili brisati upite. Ne vraćati privatne podatke drugih kupaca.
- Upiti dostupni vlasniku kroz **Cloud → Database → contact_submissions**. Postojeći projekat nema vlasnički panel, pa ga ne dodavati u ovoj fazi.
- Proveriti mogućnost imejl obaveštenja. Slanje vlasniku uključiti samo ako postoji potvrđen domen i uspešna provera slanja; inače jasno navesti da se upiti čuvaju bez imejl obaveštenja. Gmail adresa primaoca nije zamena za verifikovani domen pošiljaoca.
- Platforma trenutno nema standardnu zaštitu ograničavanjem broja zahteva; honeypot i validacija nisu potpuna zaštita od automatizovanog spama. Ne izmišljati garanciju zaštite niti neodobreno dodatno rešenje; po potrebi zasebno dogovoriti jaču zaštitu.

**Privatnost:** potvrđeno je da politika postoji, ali tekst/link nije dostavljen. Ne izmišljati pravni tekst niti praviti neispravan link. To je preostali materijal potreban za završetak saglasnosti i puštanje obrasca u javnu upotrebu; ostali delovi faze mogu napredovati nezavisno. Po dostavljanju povezati postojeću politiku, bez izmena njenih pravila.

**Prihvatljivo kada:** ispravan upit se čuva, neispravan se odbija i posetioci ne mogu pristupiti sačuvanim podacima. Uspeh se prikazuje tek nakon potvrđenog čuvanja.
**Provera:** konkretni testovi obaveznih/opcionih polja, pet dozvoljenih učestalosti, saglasnosti i honeypota; probni unos kroz UI, čitanje sačuvanog reda i brisanje samo tog probnog reda; pokušaj neovlašćenog čitanja/izmene. Imejl proveriti samo ako je stvarno uključen.

## 4. Animacije i mobilni prikaz
- Diskretno otkrivanje teksta/fotografija i brojači; scroll-driven proces bez naglih prelaza.
- Poštovati `prefers-reduced-motion`: odmah prikazati konačne brojeve i sve sadržaje.
- Na mobilnom smanjiti animacije, zadržati slike razumljivo kadrirane i omogućiti normalno skrolovanje i rad formulara.
- Proveriti širine 320, 390, 768, 1024 i 1280 px, bez prelivanja, preklapanja ili fiksne navigacije preko sadržaja.

## 5. Tehničke oblasti i SEO
- `src/assets`: originalni SVG i optimizovane fotografije kroz `.asset.json` pokazivače; `public/favicon.svg` kao stvarna datoteka.
- Zajedničke komponente navigacije/footera/logotipa; fokusirane komponente sekcija početne, mape, FAQ-a, kontakta i obrasca.
- Browser-safe modul za tačan sadržaj i zasebna schema validacija; server funkcija za čuvanje upita. Cloud migracija sa eksplicitnim grantovima i RLS-om.
- Dopuniti postojeći arhitekturni zapis da se odobreni upiti sada čuvaju server-side; ne ostaviti staru zabranu slanja kao protivurečno pravilo.
- Početna dobija tačan SEO naslov/opis i OG tekst iz dokumenta. Ne unositi `https://[DOMEN]`, nepotvrđene koordinate, radno vreme, PIB ili izmišljene URL-ove.
- Zadržati zasebne metapodatke ostalih stranica; širi SEO zadaci, Search Console, Business Profile i sitemap čekaju zaseban dogovor i stvarni javni domen.

## 6. Završna provera i ograničenja
1. Automatizovane provere projekta i testovi konkretnih pravila obrasca.
2. Browser: učitavanje svih fotografija/logotipa, navigacija, brojači, mapa, FAQ i slanje upita kroz stvarni tok.
3. Privatni upiti i server-side validacija, bez tajnih ključeva u pregledaču.
4. Pregled desktop/mobilnih slika i ponašanja bez animacija.
5. Sažetak šta je promenjeno, šta je provereno i šta ostaje.

**Preostalo od korisnika:** tekst ili URL postojeće politike privatnosti. **Ne objavljujemo bez potvrde:** Google ocenu/broj recenzija, minimalnu porudžbinu, rok odgovora, radno vreme, PIB, koordinate, sertifikate i klase jaja. **Fotografska ograničenja:** nema fotografija pilića, nosilja i solarnih panela. **Obaveštenja:** ako domen za slanje nije verifikovan, upiti se čuvaju ali imejl ne šalje.