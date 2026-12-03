export interface BrandPartner {
  name: string;
  category: string;
  origin: string;
  description: string;
  logo?: string;
}

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    name: 'Stosa Cucine',
    category: 'Cucine',
    origin: 'Toscana · Dal 1964',
    description:
      'Eccellenza italiana nella progettazione di cucine moderne, contemporanee e classiche, attenta a ergonomia e sostenibilità.',
    logo: '/images/brand/stosa.jpg',
  },
  {
    name: 'IMAB Concept',
    category: 'Cucine · Living · Notte',
    origin: 'Marche · Made in Italy',
    description:
      'Soluzioni complete e componibili per tutta la casa con finiture materiche, gres porcellanato e design contemporaneo.',
    logo: '/images/brand/imab.jpg',
  },
  {
    name: 'Doimo Salotti',
    category: 'Divani & Poltrone',
    origin: 'Veneto · Dal 1968',
    description:
      'Imbottiti sartoriali, divani modulari e poltrone progettati per durare, con tessuti tecnici e pelli selezionate.',
  },
  {
    name: 'Adok · Gruppo Doimo',
    category: 'Living & Zona Notte',
    origin: 'Veneto · Made in Italy',
    description:
      'Sistemi giorno, armadiature architettoniche e zone notte dal linguaggio pulito e personalizzabile.',
    logo: '/images/brand/adok.jpg',
  },
  {
    name: 'Marinelli Home',
    category: 'Divani & Imbottiti',
    origin: 'Puglia · Artigianato Italiano',
    description:
      'Tradizione manifatturiera e comfort avvolgente per salotti contemporanei in pelle e tessuti pregiati.',
    logo: '/images/brand/marinelli.jpg',
  },
  {
    name: 'DoimoCityLine',
    category: 'Camerette & Spazi Giovani',
    origin: 'Veneto · Made in Italy',
    description:
      'Camerette modulari, soppalchi e sistemi studio progettati per crescere in sicurezza con bambini e ragazzi.',
  },
  {
    name: 'Felis',
    category: 'Divani, Letti & Poltrone',
    origin: 'Veneto · Made in Italy',
    description:
      'Sartorialità tessile 100% italiana per divani, poltrone di design e letti imbottiti completamente sfoderabili.',
  },
  {
    name: 'Bontempi Casa',
    category: 'Tavoli, Sedie & Complementi',
    origin: 'Marche · Dal 1963',
    description:
      'Tavoli scultorei allungabili, sedie ergonomiche, madie e complementi iconici per la zona pranzo e il living.',
  },
  {
    name: 'Zamagna Italia',
    category: 'Tavoli & Sedute',
    origin: 'Emilia-Romagna · Made in Italy',
    description:
      'Tavoli in ceramica, legno e vetro e sedute contemporanee caratterizzati da precisione costruttiva e stile essenziale.',
  },
  {
    name: 'Magniflex',
    category: 'Sistemi di Riposo',
    origin: 'Toscana · Dal 1962',
    description:
      'Rivenditore autorizzato: materassi e topper certificati con tecnologie traspiranti per il benessere della colonna vertebrale.',
  },
  {
    name: 'Colombini Casa',
    category: 'Camerette & Arredo Casa',
    origin: 'San Marino · Dal 1965',
    description:
      'Composizioni coordinate per camerette a ponte, spazi giovani e ambienti versatili dal design accessibile e curato.',
  },
  {
    name: 'Fasolin',
    category: 'Camere in Legno Massello',
    origin: 'Veneto · Dal 1919',
    description:
      'Oltre un secolo di ebanisteria italiana dedicata al legno massello di frassino e alle finiture naturali per la zona notte.',
  },
];
