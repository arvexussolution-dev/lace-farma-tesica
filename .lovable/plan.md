# Plan: Premium Coverflow galerija na početnoj

## Cilj
Ukloniti posebnu stranicu galerije i postojeće fotografije pretvoriti u jednu zaokruženu, dark cinematic Coverflow sekciju na početnoj, odmah posle zlatne mape. Ostale sekcije i njihov dizajn ostaju nepromenjeni.

## Šta se menja
1. **Nova desktop galerija posle mape**
   - Uvesti izdvojenu komponentu sa svih osam postojećih, potvrđenih fotografija farme, pogona i logistike.
   - Sekcija dobija sticky scenu približno visine ekrana i produžen vertikalni hod dovoljan da svaka fotografija stabilno dođe u centar.
   - Vertikalni skrol direktno upravlja horizontalnim Coverflow kretanjem: centralna fotografija je dominantna i oštra, susedne su manje, diskretnije i blago rotirane u 3D perspektivi.
   - Aktivna fotografija dobija postojeću kategoriju i opis u stilu dostavljene reference, uz suptilan prelaz teksta.
   - Po završetku poslednje fotografije sticky ponašanje prestaje i stranica prirodno nastavlja na sekciju porodične tradicije; skrol unazad vraća animaciju tačno obrnutim redom.

2. **Mobilni prikaz bez zaključavanja skrola**
   - Prikazati centralnu fotografiju i delove susednih fotografija kao jasan Coverflow.
   - Horizontalni swipe menja aktivnu fotografiju, dok vertikalni pokret uvek ostaje slobodan za nastavak kroz stranicu.
   - Vertikalni prolazak kroz sekciju može postepeno menjati aktivnu fotografiju, ali bez desktop pinned efekta i bez presretanja prirodnog skrola.
   - Obezbediti stabilan odnos stranica fotografija, rezervisan prostor i lazy loading bez pomeranja sadržaja.

3. **Performanse i pristupačnost**
   - Koristiti postojeću React/Tailwind arhitekturu, `requestAnimationFrame`, CSS `transform` i `opacity`, bez dodavanja nove teške animacione biblioteke.
   - Ažurirati samo elemente koji su vidljivi oko aktivne fotografije i izbeći reflow tokom skrola.
   - Za `prefers-reduced-motion` prikazati mirnu, horizontalno prevlačivu galeriju bez sticky skrol animacije.
   - Dodati tastatursku navigaciju i jasne oznake trenutne fotografije, bez klasičnih strelica i automatskog smenjivanja.

4. **Uklanjanje posebne galerije**
   - Ukloniti rutu `/galerija` i njenu grid/lightbox stranicu.
   - Ukloniti stavku „Galerija“ iz zajedničke navigacije, čime nestaje iz desktop menija, mobilnog menija i footera.
   - Zadržati zajedničke izvore fotografija i premestiti njihove kategorije/opise u jedan ponovo upotrebljiv podatkovni skup za novu sekciju.
   - Ažurirati testove ruta i evidenciju faza tako da odgovaraju novoj strukturi sajta.

## Tehnički detalji
- Desktop progres računaće se iz položaja i visine galerijske sekcije, a svaka fotografija će interpolirati `translate3d`, `scale`, `rotateY`, `opacity` i sloj prikaza oko aktivnog indeksa.
- Mobilni swipe koristiće pointer događaje sa pragom horizontalnog pokreta i proverom smera, kako vertikalni gest ne bi bio blokiran.
- Dostavljena slika služi samo kao vizuelna referenca za odnos centralne i bočnih fotografija; neće biti ponovo ugrađena jer originalna fotografija farme već postoji među odobrenim materijalima.

## Acceptance criteria
- Nova galerija je odmah posle zlatne mape i koristi svih osam postojećih fotografija bez ponavljanja unutar sekcije.
- Na desktopu vertikalni skrol fluidno vodi kroz svih osam kadrova, sa jednom dominantnom centralnom fotografijom i vidljivim susedima.
- Na telefonu swipe radi horizontalno, a vertikalni skrol ostaje prirodan i ne zaključava korisnika u galeriji.
- Animacija radi u oba smera, nema automatskog smenjivanja, strelica, layout shift-a ni horizontalnog preliva stranice.
- Reduced-motion režim ostaje potpuno upotrebljiv.
- `/galerija` i stavka menija više ne postoje; sve ostale stranice, sekcije, loader, video priča, mapa i kontakt tok ostaju nepromenjeni.

## Provera
- Pokrenuti postojeće testove ruta i sadržaja, uz prilagođenu proveru da `/galerija` više nije javna ruta.
- Proveriti desktop tok skrolom napred/nazad kroz svih osam fotografija i prirodan izlazak ka sledećoj sekciji.
- Proveriti swipe, vertikalni prolaz, tekst i preliv na 320, 390, 768, 1024 i 1280 px.
- Proveriti reduced-motion, tastaturu, lazy loading, konzolu i završni status projekta.
