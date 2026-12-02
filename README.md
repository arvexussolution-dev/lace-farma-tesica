# Lace Farma Tesica

## Samostalan hosting na Vercel-u

Projekat je TanStack Start aplikacija sa SSR-om. `vite.config.ts` koristi postojeći Nitro adapter sa `vercel` presetom i generiše Vercel Build Output API u `.vercel/output`. Ne postavljati `dist` kao Output Directory i ne dodavati SPA preusmeravanje na `index.html`.

1. Uvezite ovaj Git repozitorijum u Vercel, sa korenom projekta kao Root Directory.
2. Podešavanja su u `vercel.json`: Framework Preset **Other**, instalacija `bun install --frozen-lockfile`, Build Command `bun run build`. Ostavite Output Directory bez ručnog override-a. Koristite Node.js 22.x.
3. Ako koristite postojeći Lovable Cloud, u Vercel Environment Variables prenesite vrednosti `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` i `VITE_SUPABASE_PROJECT_ID` iz svojih postojećih lokalnih podešavanja. Ne stavljajte privatne ključeve u `VITE_*` promenljive niti u Git. Ova priprema ne seli bazu ni naloge.
4. Pokrenite Vercel deployment kada budete spremni; deployment nije pokrenut iz ovog projekta tokom pripreme.

### Mediji

- Svih **119 korišćenih originalnih medija** (~28 MB), uključujući fotografije, originalni logo, mapu, 52 desktop/mobile početne ploče, 51 ploču podstranica, postere i tri rezervna MP4 snimka, nalazi se u `public/media/`.
- Devet originalnih težina fontova DM Sans i Manrope, sa OFL licencama, nalazi se u `public/media/fonts/`. Google Fonts nije potreban tokom otvaranja sajta.
- `src/lib/local-media.json` sadrži lokalne URL-ove, izvorne veličine i SHA-256 kontrolne otiske. Nazivi fajlova imaju otisak sadržaja za bezbedno dugotrajno keširanje. Ni jedan runtime medij ne koristi Lovable asset proxy.
- Stari `.asset.json` zapisi u `src/assets` ostaju samo kao istorijsko poreklo medija: aplikacija ih ne uvozi, niti se mediji preuzimaju tokom instalacije ili build-a. Nekorišćene stare varijante sekvenci nisu kopirane u javni paket.
- Nisu menjani kadrovi, rezolucije, kompresija, vreme loadera, GSAP animacije, skrol-logika ni tekstovi.

Provera originalnih fajlova i putanja: `bun run test -- src/test/local-media.test.ts src/test/scroll-sequence-budget.test.ts --maxWorkers=2`.

Provereno tokom pripreme: svih 42 testa prolaze; svih 119 lokalnih URL-ova vraća originalne fajlove; početna desktop/mobile sekvenca, povratni skrol tri podstranice, galerija i tri MP4 fallback-a rade na 1440/390 px uz potpuno blokiran stari medijski proxy i Google Fonts. Automatska provera projekta prolazi. Stvarni Vercel build/deployment i javna Vercel adresa nisu pokrenuti niti provereni.

Kontakt forma ostaje isključena dok vlasnik ne potvrdi politiku privatnosti; ova priprema ne aktivira prikupljanje upita niti slanje imejlova. Pre javnog pokretanja proverite svih sedam stranica, direktno otvaranje i osvežavanje podstranica, video fallback i desktop/mobilni skrol na stvarnoj Vercel adresi.

Razvijamo moderan i vizuelno impresivan premium veb-sajt za farmu LAĆE iz Tešice, Srbija (preko 50.000 kokošaka nosilja, proizvodnja konzumnih jaja).

Kreativni pravac: DARK CINEMATIC PREMIUM.
- Paleta boja: Tamnozelena (#08130D, #112219) kao dominantna, amber/narandžasta (#E87A1E) kao akcenat, krem (#F4EFEA) za svetle akcente, off-white (#F5F7F5) za tekst.
- Tipografija: Moderna, čista geometrijska tipografija sa elegantnim naslovima.
- Jezik i pismo: Srpski jezik, latinica, ekavica.
- Potpuna responzivnost i optimizacija za mobilne uređaje.

Zadatak za Fazu 1:
1. Konfigurisati dizajn sistem sa brend bojama, tipografijom i tamnom temom.
2. Napraviti fiksnu, elegantnu navigaciju (Navbar) sa linkovima: Početna, O nama, Proizvodnja, Proizvodi, Distribucija, Galerija, Kontakt, CTA dugmetom za B2B upit i responzivnim menijem za mobilne uređaje.
3. Napraviti monumentalan brendirani footer sa sekcijama o lokaciji (Tešica, Srbija), brzim linkovima, kontakt podacima za veleprodaju i obaveštenjem o poreklu.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/83915009-37b0-4644-a7e8-2d6499c31767).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
