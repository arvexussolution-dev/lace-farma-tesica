# Redizajn „Porodična tradicija" + jedinstven sistem animacija tipografije

## 1. Sekcija „Porodična tradicija" (početna)
- Mala zlatna oznaka PORODIČNA TRADICIJA sa tankom linijom koja se iscrtava.
- Asimetričan raspored na računaru: levo ogroman broj **20+** i ispod GODINA ISKUSTVA; desno naslov „Porodično iskustvo. Savremena proizvodnja." i dva dostavljena pasusa.
- Ispod: postojeća fotografija farme (sa već dogovorenim mekim prelazom ivica), otkriva se kroz masku uz blago smanjenje sa 1.06 na 1; zatim veoma blag parallax unutar okvira.
- Na telefonu: sve u jednoj koloni (broj, naslov, tekst, fotografija), uz ujednačene razmake.
- Sadržaj: novi tekst je onaj koji ste dostavili. Činjenica „više od 20 godina" ostaje. Stari pomen „većeg kapaciteta" i „tima ljudi" ide u dostavljeni pasus samo ako želite; po difoltu koristim isključivo vaš tekst.

Redosled animacije (jednom, pri ulasku u sekciju): oznaka i linija → brojač 0–20, pa znak + → naslov red po red (iz maske naviše, 0,8 s, razmak 0,12 s) → pasusi red po red, blago → fotografija.

## 2. Zajednički sistem animacija za ceo sajt
Pet ponovo upotrebljivih elemenata, primenjenih umereno:
- **Glavni naslovi stranica (H1)** — izražajnije otkrivanje slova/redova iz maske pri otvaranju stranice, tek kad je font učitan (O nama, Proizvodnja, Proizvodi, Distribucija, Kontakt, Politika privatnosti).
- **Naslovi sekcija (H2)** — isto otkrivanje redova iz maske kad naslov uđe u ekran (početna: mapa, galerija uvod, iskustva, česta pitanja, kontakt; podstranice).
- **Podnaslovi (H3)** — samo blago podizanje i pojavljivanje.
- **Zlatne oznake** — blago pojavljivanje sa kratkom linijom.
- **Uvodni pasusi** važnih sekcija — postepeno po redovima; obični tekstovi ostaju mirni radi čitljivosti.
- **Fotografije** — otkrivanje samo na nekoliko značajnih slika (tradicija, uvodne slike podstranica).
- **Brojevi** — kratko odbrojavanje samo tamo gde postoji tačan broj (20+, postojeći brojač ako ga ima); vrednosti se ne menjaju.

Ne dira se: scroll video priča sa loaderom, galerija sa četiri poglavlja, zlatna mapa i njena interakcija, efekti navigacije i dugmadi.

## 3. Provera
- Računar 1280, tablet 820, telefon 390 i 320.
- Brz skrol naniže i nazad, promena širine prozora, prelazak sa stranice na stranicu, smanjeno kretanje.
- Da se nijedan naslov ne „izgubi" niti preseče posle promene širine ili učitavanja fonta, da nema treperenja i skokova.
- Postojeći testovi i dodatni test da broj ostaje „20+".

## Tehnički detalji
- Novi modul `src/components/motion/` sa komponentama `HeadingReveal`, `TextReveal`, `EyebrowReveal`, `ImageReveal`, `CounterReveal` (useGSAP, SplitText `autoSplit` + `onSplit` vraća tween, `mask: "lines"`, ScrollTrigger `once: true`), čekanje `document.fonts.ready`.
- Pristupačnost: SplitText `aria: "auto"`; elementi su vidljivi bez JS-a (početno skrivanje samo kroz klasu koju dodaje klijent), reduced-motion = bez animacije.
- ScrollTrigger se ne kači na pinned galeriju niti scroll priču; posle učitavanja loader-a poziva se `ScrollTrigger.refresh()` da pozicije budu tačne.
- Postojeći `scroll-counter.tsx` se pregleda i usklađuje sa `CounterReveal` umesto dupliranja.
- Semantika (h1/h2/h3), linkovi i SEO ostaju isti; AGENTS.md dobija pravilo o zajedničkom motion modulu.
