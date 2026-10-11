import farm from '@/assets/1_dolazak-do-farme_16x9.webp.asset.json';
import sorting from '@/assets/2_jaja-sortiranje_16x9.webp.asset.json';
import cold from '@/assets/3_hladnjaca_16x9.webp.asset.json';
import van from '@/assets/4_dvoriste-sa-kombijem_16x9.webp.asset.json';
import dispatch from '@/assets/otprema-hladnjaca.webp.asset.json';
import packing from '@/assets/pakerica_16x9_jace.webp.asset.json';
import silos from '@/assets/silosi-hrane.webp.asset.json';
import forklift from '@/assets/viljuskar.webp.asset.json';
export const photos = { farm, sorting, cold, van, dispatch, packing, silos, forklift };
export const galleryItems = [
 { photo: farm, group: 'Farma', chapter: 'NAŠA FARMA', alt: 'Prilaz živinarskoj farmi Laće u Tešici kod Aleksinca' },
 { photo: silos, group: 'Farma', chapter: 'NAŠA FARMA', alt: 'Silosi za hranu pored pogona farme Laće' },
 { photo: forklift, group: 'Farma', chapter: 'NAŠA PRIČA', alt: 'Viljuškar ispred hangara farme Laće' },
 { photo: sorting, group: 'Pogon', chapter: 'NAŠI PROIZVODI', alt: 'Automatske linije za sortiranje jaja na farmi Laće' },
 { photo: packing, group: 'Pogon', chapter: 'NAŠI PROIZVODI', alt: 'Pakerica i transportne linije za jaja' },
 { photo: dispatch, group: 'Logistika', chapter: 'NAŠI PROIZVODI', alt: 'Pakovanja svežih jaja spremna za otpremu' },
 { photo: cold, group: 'Logistika', chapter: 'OD FARME DO VAS', alt: 'Hladnjača za čuvanje jaja pre isporuke' },
 { photo: van, group: 'Logistika', chapter: 'OD FARME DO VAS', alt: 'Dvorište farme Laće sa kombijem za isporuku' },
] as const;
export const contact = { phone: '060 463 1539', tel: 'tel:+381604631539', email: 'zivinarskafarmalace@gmail.com', address: 'Vuka Karadžića bb, 18212 Tešica, Opština Aleksinac, Nišavski okrug, Srbija' };
export const steps = [
 { title: 'Prijem i uzgoj', text: 'Odvojena farma za prijem i uzgoj jednodnevnih pilića, sa uslovima prilagođenim najosetljivijoj fazi.', photo: farm, alt: 'Hala živinarske farme Laće u Tešici kod Aleksinca, spoljni pogled' },
 { title: 'Nega koka nosilja', text: 'Farma koka nosilja pod svakodnevnom brigom i nadzorom, uz kontrolisanu ishranu i redovno održavanje prostora.', photo: forklift, alt: 'Hangar i objekti farme Laće u Tešici' },
 { title: 'Ishrana i skladištenje', text: 'Hrana se pažljivo bira i čuva u za to namenjenim prostorima, odvojeno od proizvodnih objekata.', photo: silos, alt: 'Silosi za hranu pored pogona farme Laće u Tešici' },
 { title: 'Pakovanje i hladnjača', text: 'Nakon prikupljanja jaja se pakuju i čuvaju u hladnjači do otpreme, uz internu kontrolu spremnosti pre transporta.', photo: sorting, alt: 'Automatske linije za sortiranje i pakovanje jaja na farmi Laće' },
 { title: 'Isporuka', text: 'Sopstveni vozni park, od kombija do kamiona, i rute planirane prema dogovorenoj dinamici isporuke.', photo: van, alt: 'Kombi Laće spreman za otpremu u dvorištu farme u Tešici' },
];
export const qualities: readonly (readonly [string,string])[] = [
 ['Higijena i održavanje', 'Redovno čišćenje i održavanje objekata kao stalan deo rada, ne kao povremena akcija.'],
 ['Kontrolisana ishrana', 'Hrana se pažljivo bira i skladišti u namenskim prostorima, odvojeno od proizvodnje.'],
 ['Solarna energija', 'Deo potreba farme pokrivamo solarnim panelima — stabilnije funkcionisanje i manji otisak.'],
];
export const testimonials: readonly (readonly [string,string])[] = [
 ['Dragan Milenković', 'Uvek sveža jaja, pristupačna cena, ljubazni radnici.'],
 ['Bojan Popović', 'Visok nivo kvaliteta i usluge.'],
 ['Aleksandra Dinić', 'Sva čast za ljubaznost, kvalitet i uslugu, vaš trud i rad su na visokom nivou.'],
];
export const faqs: readonly (readonly [string,string])[] = [
 ['Da li isporučujete jaja na moju lokaciju?', 'Isporuke organizujemo na široj teritoriji Srbije, od Novog Sada do Vranja. Za konkretnu lokaciju i količine kontaktirajte nas na 060 463 1539 ili putem forme.'],
 ['Kako mogu da naručim jaja?', 'Pozovite nas ili pošaljite upit putem forme. Nakon toga dogovaramo količine, pakovanje i dinamiku isporuke.'],
 ['Da li je moguća redovna isporuka?', 'Da. Za poslovne kupce dogovaramo kontinuiranu isporuku prema potrebama i lokaciji.'],
 ['Kako čuvate jaja pre isporuke?', 'Nakon pakovanja jaja se čuvaju u hladnjači i pripremaju za otpremu, uz internu proveru pre isporuke.'],
 ['Koja pakovanja su dostupna?', 'Pakovanja i raspoložive količine definišu se prema aktuelnoj ponudi i potrebama kupca.'],
 ['Gde se nalazi farma?', 'U Tešici kod Aleksinca, Vuka Karadžića bb, 18212 Tešica, Nišavski okrug.'],
];
