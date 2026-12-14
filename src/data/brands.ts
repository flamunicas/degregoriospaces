export interface BrandPartner {
  name: string;
  category: string;
  origin: string;
  description: string;
  logo?: string;
  url?: string;
  invertLogo?: boolean;
}

export const BRAND_PARTNERS: BrandPartner[] = [
  {
    name: 'Stosa Cucine',
    category: 'Cucine',
    origin: 'Toscana · Dal 1964',
    description:
      'Eccellenza italiana nella progettazione di cucine moderne, contemporanee e classiche, attenta a ergonomia e sostenibilità.',
    logo: '/images/brand/stosa.jpg',
    url: 'https://www.stosacucine.com/it/',
  },
  {
    name: 'IMAB Concept',
    category: 'Cucine · Living · Notte',
    origin: 'Marche · Made in Italy',
    description:
      'Soluzioni complete e componibili per tutta la casa con finiture materiche, gres porcellanato e design contemporaneo.',
    logo: '/images/brand/imab.jpg',
    url: 'https://www.imab-concept.it/',
  },
  {
    name: 'Adok · Gruppo Doimo',
    category: 'Living & Zona Notte',
    origin: 'Veneto · Made in Italy',
    description:
      'Sistemi giorno, armadiature architettoniche e zone notte dal linguaggio pulito e personalizzabile.',
    logo: '/images/brand/adok.jpg',
    url: 'https://www.adok.it/',
  },
  {
    name: 'Marinelli Home',
    category: 'Divani & Imbottiti',
    origin: 'Puglia · Artigianato Italiano',
    description:
      'Tradizione manifatturiera e comfort avvolgente per salotti contemporanei in pelle e tessuti pregiati.',
    logo: '/images/brand/marinelli.jpg',
    url: 'https://www.marinellihome.com/',
  },
  {
    name: 'LeComfort',
    category: 'Divani & Letti Imbottiti',
    origin: 'Veneto · Made in Italy',
    description:
      'Divani, poltrone e letti imbottiti dal design contemporaneo con tessuti sfoderabili e soluzioni modulari.',
    logo: '/images/brand/lecomfort.svg',
    url: 'https://lecomfort.it/',
    invertLogo: true,
  },
  {
    name: 'DoimoCityLine',
    category: 'Camerette & Spazi Giovani',
    origin: 'Veneto · Made in Italy',
    description:
      'Camerette modulari, soppalchi e sistemi studio progettati per crescere in sicurezza con bambini e ragazzi.',
    logo: '/images/brand/doimocityline.png',
    url: 'https://www.doimocityline.com/',
  },
  {
    name: 'Fasolin',
    category: 'Camere in Legno Massello',
    origin: 'Veneto · Dal 1919',
    description:
      'Oltre un secolo di ebanisteria italiana dedicata al legno massello di frassino e alle finiture naturali per la zona notte.',
    logo: '/images/brand/fasolin.png',
    url: 'https://www.fasolin.it/',
  },
  {
    name: 'Colombini Casa',
    category: 'Camerette & Arredo Casa',
    origin: 'San Marino · Dal 1965',
    description:
      'Composizioni coordinate per camerette a ponte, spazi giovani e ambienti versatili dal design accessibile e curato.',
    logo: '/images/brand/colombini.png',
    url: 'https://www.colombinicasa.com/it/',
  },
  {
    name: 'Biel',
    category: 'Divani & Poltrone',
    origin: 'Puglia · Made in Italy',
    description:
      'Imbottiti artigianali, divani relax e soluzioni su misura pensate per il comfort quotidiano.',
    logo: '/images/brand/biel.png',
    url: 'https://biel.it/',
    invertLogo: true,
  },
  {
    name: 'Abitare Interior',
    category: 'Arredo & Complementi',
    origin: 'Italia · Made in Italy',
    description:
      'Proposte di arredamento contemporaneo per zona giorno, notte e complementi coordinati.',
    logo: '/images/brand/abitare.png',
    url: 'https://abitareinterior.it/',
  },
  {
    name: 'Magniflex',
    category: 'Sistemi di Riposo',
    origin: 'Toscana · Dal 1962',
    description:
      'Rivenditore autorizzato: materassi e topper certificati con tecnologie traspiranti per il benessere della colonna vertebrale.',
    logo: '/images/brand/magniflex.png',
    url: 'https://www.magniflex.com/it',
  },
  {
    name: 'Zamagna Italia',
    category: 'Tavoli & Sedute',
    origin: 'Emilia-Romagna · Made in Italy',
    description:
      'Tavoli in ceramica, legno e vetro e sedute contemporanee caratterizzati da precisione costruttiva e stile essenziale.',
    logo: '/images/brand/zamagna.svg',
    url: 'https://zamagna.it/',
  },
  {
    name: 'Net Cucine',
    category: 'Cucine',
    origin: 'Italia · Made in Italy',
    description:
      'Cucine moderne e funzionali con ampia scelta di finiture, piani di lavoro e soluzioni salvaspazio.',
    logo: '/images/brand/netcucine.png',
    url: 'https://www.netcucine.it/',
  },
  {
    name: 'Prima Cucine',
    category: 'Cucine',
    origin: 'Italia · Made in Italy',
    description:
      'Progetti cucina dal design essenziale, pensati per unire praticità quotidiana e cura dei dettagli.',
    logo: '/images/brand/primacucine.svg',
    url: 'https://www.primacucine.it/',
  },
  {
    name: 'Zanini',
    category: 'Camere & Zona Notte',
    origin: 'Veneto · Made in Italy',
    description:
      'Armadi, letti e gruppi notte dal design pulito, realizzati con attenzione ai materiali e alla durata.',
    logo: '/images/brand/zanini.png',
    url: 'https://www.zaninisrl.it/',
  },
  {
    name: 'La Seggiola',
    category: 'Tavoli, Sedie & Complementi',
    origin: 'Italia · Made in Italy',
    description:
      'Sedie, tavoli allungabili e complementi d’arredo per la casa contemporanea e la zona pranzo.',
    logo: '/images/brand/laseggiola.svg',
    url: 'https://www.laseggiola.it/',
  },
];
