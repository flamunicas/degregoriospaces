export type OutletCategory =
  | 'Cucine'
  | 'Zona Giorno'
  | 'Divani & Poltrone'
  | 'Zona Notte'
  | 'Camerette';

export interface OutletProduct {
  slug: string;
  title: string;
  brand: string;
  category: OutletCategory;
  listPrice: number | null;
  outletPrice: number | null;
  summary: string;
  dimensions: string;
  specs: string[];
  images: string[];
  featured?: boolean;
}

export const OUTLET_CATEGORIES: ('Tutti' | OutletCategory)[] = [
  'Tutti',
  'Cucine',
  'Zona Giorno',
  'Divani & Poltrone',
  'Zona Notte',
  'Camerette',
];

export const OUTLET_PRODUCTS: OutletProduct[] = [
  {
    slug: 'cucina-imab-concept-piana',
    title: 'Cucina IMAB Concept mod. Piana',
    brand: 'IMAB Concept',
    category: 'Cucine',
    listPrice: 16500,
    outletPrice: 8500,
    summary:
      'Composizione scenografica con ampia parete colonne, vetrina illuminata LED, isola centrale e top in gres porcellanato Laminam Calacatta Black bocciardato.',
    dimensions: 'Colonne L.385 × P.60 · Isola L.245 × P.96 cm',
    specs: [
      'Colonne dispensa L.60 e vetrina L.60 con luce LED',
      'Basi L.60 con cesti estraibili',
      'Top gres porcellanato Laminam Calacatta Black bocciardato con torretta estraibile',
      'Elettrodomestici Haier inclusi: piano gas L.75, forno L.60, lavastoviglie, maxi frigo L.75',
    ],
    images: [
      '/images/outlet/cucina-piana-1.jpg',
      '/images/outlet/cucina-piana-2.jpg',
      '/images/outlet/cucina-piana-3.jpg',
    ],
    featured: true,
  },
  {
    slug: 'cucina-lungomare',
    title: 'Cucina con Isola mod. Lungomare',
    brand: 'Made in Italy · Electrolux',
    category: 'Cucine',
    listPrice: 14899.99,
    outletPrice: 6899.99,
    summary:
      'Cucina con isola completa di elettrodomestici Electrolux, piano a induzione, cappa sospesa Elica Black Matt e top in gres porcellanato.',
    dimensions: 'Colonne L.180 × H.216 · Isola L.250 × P.99 cm',
    specs: [
      'Elettrodomestici Electrolux con piano cottura a induzione L.80',
      'Cappa Elica sospesa finitura Black Matt',
      'Top in gres porcellanato sp. 1,2 cm e lavello Elleci in fragranite nero sottotop',
      'Vetrine retro-isola con luce LED e piano snack sp. 4 cm in tinta colonne',
    ],
    images: [
      '/images/outlet/cucina-lungomare-1.jpg',
      '/images/outlet/cucina-lungomare-2.jpg',
    ],
    featured: true,
  },
  {
    slug: 'camera-tea-fasolin',
    title: 'Camera TEA in Legno Massello',
    brand: 'Fasolin',
    category: 'Zona Notte',
    listPrice: 14392,
    outletPrice: 7000,
    summary:
      'Elegante camera matrimoniale completa realizzata in pregiato legno massello di frassino, simbolo di maestria artigianale italiana.',
    dimensions: 'Armadio L.284 × H.250 × P.69 · Letto L.177 × P.218 cm',
    specs: [
      'Struttura e frontali in legno massello di frassino',
      'Armadio L.284 × H.250 × P.69 cm',
      'Comò L.140 × H.84 × P.50 cm e comodini L.60 × H.43,5 × P.40 cm',
      'Letto L.177 × P.218 × H.106 cm + specchiera 100 × 100 cm',
    ],
    images: [
      '/images/outlet/camera-tea-1.jpg',
      '/images/outlet/camera-tea-2.jpg',
    ],
    featured: true,
  },
  {
    slug: 'divano-penisola-sb-milano',
    title: 'Divano con Penisola mod. Marx',
    brand: 'SB Milano',
    category: 'Divani & Poltrone',
    listPrice: 3814,
    outletPrice: 1600,
    summary:
      'Divano con penisola dal design contemporaneo in versione Big Motion, pensato per offrire massima profondità e comfort quotidiano.',
    dimensions: 'Composizione con penisola · Versione Big Motion',
    specs: [
      'Modello Marx firmato SB Milano',
      'Versione Big Motion con sedute ampliabili',
      'Disponibile in pronta consegna dallo showroom',
    ],
    images: [
      '/images/outlet/divano-sbmilano-1.jpg',
      '/images/outlet/divano-sbmilano-2.jpg',
    ],
    featured: true,
  },
  {
    slug: 'divano-biel-kay',
    title: 'Divano Lineare 3 Posti Maxi mod. KAY',
    brand: 'Biel',
    category: 'Divani & Poltrone',
    listPrice: 2570,
    outletPrice: 1400,
    summary:
      'Divano lineare 3 posti maxi con panchetta reversibile posizionabile su 4 lati e rivestimento in tessuto antimacchia sfoderabile e lavabile.',
    dimensions: 'Divano L.240 × P.98 × H.95 · Panchetta L.85 × P.87 cm',
    specs: [
      '3 posti maxi con panchetta reversibile su 4 lati',
      'Tessuto tecnico antimacchia, completamente sfoderabile e lavabile',
      'Dimensioni divano L.240 × P.98 × H.95 cm',
      'Dimensioni panchetta L.85 × P.87 cm',
    ],
    images: [
      '/images/outlet/divano-kay-1.jpg',
      '/images/outlet/divano-kay-2.jpg',
    ],
  },
  {
    slug: 'poltrona-felis-lizzie',
    title: 'Poltrona mod. Lizzie',
    brand: 'Felis',
    category: 'Divani & Poltrone',
    listPrice: 1679.99,
    outletPrice: 799.99,
    summary:
      'Poltrona di design italiano in tessuto completamente sfoderabile impreziosita da piedini in metallo finitura rame.',
    dimensions: 'Poltrona living · Pronta consegna',
    specs: [
      'Rivestimento in tessuto completamente sfoderabile',
      'Piedini slanciati in metallo finitura rame',
      'Design e manifattura 100% Made in Italy Felis',
    ],
    images: [
      '/images/outlet/poltrona-felis-1.jpg',
      '/images/outlet/poltrona-felis-2.jpg',
    ],
  },
  {
    slug: 'tavolo-great-black-marble',
    title: 'Tavolo Allungabile Great Black Marble + Sedie',
    brand: 'Made in Italy',
    category: 'Zona Giorno',
    listPrice: 3350,
    outletPrice: 1500,
    summary:
      'Tavolo scultoreo estensibile fino a 4 metri (8–16 posti) con piano in ceramica Marmo Nero opaco 11 mm, abbinato alle sedie Betta Grey.',
    dimensions: 'L.160 / 220 / 280 / 340 / 400 × P.90 × H.76 cm',
    specs: [
      'Basamento in acciaio Grigio opaco ad alta stabilità',
      'Piano in ceramica sp. 11 mm finitura Marmo Nero opaco',
      '4 allunghe in MDF melaminico Nero opaco (da 8 a 16 posti)',
      'Abbinato a sedia Betta Grey (H.84 × L.48 × P.55 cm)',
    ],
    images: [
      '/images/outlet/tavolo-great-1.jpg',
      '/images/outlet/tavolo-great-2.jpg',
    ],
  },
  {
    slug: 'tavolo-bollard-onice-gold',
    title: 'Tavolo Bollard Onice Gold + 4 Sedie Snug',
    brand: 'Made in Italy',
    category: 'Zona Giorno',
    listPrice: 3500,
    outletPrice: 1700,
    summary:
      'Tavolo con meccanismo girevole e basamento Champagne Oro opaco, piano in ceramica Onice lucido 11 mm e set di 4 sedie Snug incluse.',
    dimensions: 'L.160 × P.100/160 × H.74,5 cm (6–10 posti)',
    specs: [
      'Basamento scultoreo in finitura Champagne Oro opaco',
      'Piano ceramica 11 mm Onice lucido con meccanismo girevole',
      'Ospita comodamente da 6 a 10 commensali',
      'Include n. 4 sedie Snug (H.80 × L.50 × P.60 cm)',
    ],
    images: [
      '/images/outlet/tavolo-bollard-1.jpg',
      '/images/outlet/tavolo-bollard-2.jpg',
    ],
  },
  {
    slug: 'parete-attrezzata-arcadia',
    title: 'Parete Attrezzata Arcadia',
    brand: 'Made in Italy',
    category: 'Zona Giorno',
    listPrice: 2899.99,
    outletPrice: 1299.99,
    summary:
      'Ampia composizione living da 363 cm completa di piano TV sospeso e vetrine espositive retroilluminate.',
    dimensions: 'L.363 cm',
    specs: [
      'Lunghezza totale composizione L.363 cm',
      'Piano porta TV sospeso integrato',
      'Vetrine espositive con retroilluminazione LED',
    ],
    images: [
      '/images/outlet/parete-arcadia-1.jpg',
      '/images/outlet/parete-arcadia-2.jpg',
    ],
  },
  {
    slug: 'parete-attrezzata-luce',
    title: 'Parete Attrezzata Sospesa Luce',
    brand: 'Made in Italy',
    category: 'Zona Giorno',
    listPrice: 1499.99,
    outletPrice: 799.99,
    summary:
      'Composizione compatta e luminosa con pannello porta TV e illuminazione LED integrata, ideale per living contemporanei.',
    dimensions: 'L.180 cm',
    specs: [
      'Struttura sospesa lunghezza L.180 cm',
      'Pannello porta TV dedicato con passacavi nascosti',
      'Illuminazione LED d’atmosfera integrata',
    ],
    images: [
      '/images/outlet/parete-luce-1.jpg',
      '/images/outlet/parete-luce-2.jpg',
    ],
  },
  {
    slug: 'cucina-espress',
    title: 'Cucina Lineare mod. Espress',
    brand: 'Made in Italy · Beko',
    category: 'Cucine',
    listPrice: 3999,
    outletPrice: 2199,
    summary:
      'Cucina lineare compatta e completa da 330 cm con frigorifero congelatore e forno elettrico ventilato ad incasso Beko.',
    dimensions: 'L.330 × H.216 cm',
    specs: [
      'Sviluppo lineare L.330 × H.216 cm',
      'Frigorifero congelatore ad incasso L.60 Beko',
      'Forno elettrico ventilato ad incasso L.60 Beko',
    ],
    images: [
      '/images/outlet/cucina-espress-1.jpg',
      '/images/outlet/cucina-espress-2.jpg',
    ],
  },
  {
    slug: 'cucina-penisola-linea',
    title: 'Cucina con Penisola Bifacciale mod. Linea',
    brand: 'Made in Italy',
    category: 'Cucine',
    listPrice: null,
    outletPrice: null,
    summary:
      'Grande cucina ad angolo con penisola bifacciale attrezzata e frigorifero da incasso maxi da 75 cm. Offerta riservata in showroom.',
    dimensions: 'Cucina L.483 × 290 × H.219 · Penisola L.242 × P.95 cm',
    specs: [
      'Composizione ampia L.483 × 290 × H.219 cm',
      'Penisola bifacciale L.242 × P.95 cm',
      'Frigorifero ad incasso maxi da 75 cm',
      'Trattativa e quotazione Outlet dedicata in showroom',
    ],
    images: [
      '/images/outlet/cucina-linea-1.jpg',
      '/images/outlet/cucina-linea-2.jpg',
    ],
  },
  {
    slug: 'camera-crea',
    title: 'Camera Matrimoniale CREA',
    brand: 'Made in Italy',
    category: 'Zona Notte',
    listPrice: 3999,
    outletPrice: 2199,
    summary:
      'Camera completa con armadio battente 6 ante, letto Artemide con comodini integrati, comò sfalsato e specchiera Stone Medium.',
    dimensions: 'Armadio L.275 × H.256 · Comò L.130 cm',
    specs: [
      'Armadio battente 6 ante L.275 × H.256 cm con cassettiera interna',
      'Comò CREA a volumi sfalsati L.130 cm',
      'Letto Artemide con comodini integrati',
      'Specchiera di design Stone Medium inclusa',
    ],
    images: [
      '/images/outlet/camera-crea-1.jpg',
      '/images/outlet/camera-crea-2.jpg',
    ],
  },
  {
    slug: 'cameretta-ponte-colombini-casa',
    title: 'Composizione Cameretta a Ponte',
    brand: 'Colombini Casa',
    category: 'Camerette',
    listPrice: 4500,
    outletPrice: 1600,
    summary:
      'Cameretta a ponte completa di letto orizzontale, libreria terminale, scrittoio sospeso, sedia e materasso a molle insacchettate in omaggio.',
    dimensions: 'Armadio L.375 × H.260 × P.60 · Scrittoio L.120 × P.51 cm',
    specs: [
      'Armadio a ponte L.375 × H.260 × P.60 cm con cassettiera 3 cassetti L.90',
      'Letto singolo orizzontale con rete 80 × 190 cm',
      'Libreria terminale, scrittoio sospeso L.120 × P.51 cm e sedia inclusa',
      'Materasso a molle insacchettate in omaggio',
    ],
    images: [
      '/images/outlet/cameretta-ponte-1.jpg',
      '/images/outlet/cameretta-ponte-2.jpg',
    ],
  },
  {
    slug: 'cameretta-jazz',
    title: 'Cameretta Completa Jazz',
    brand: 'Made in Italy',
    category: 'Camerette',
    listPrice: 3799.99,
    outletPrice: 1999.99,
    summary:
      'Cameretta ragazzi con letto piazza e mezza, armadio 6 ante con vano TV, libreria con scrivania integrata e pensili sospesi.',
    dimensions: 'Armadio L.275 × H.256 · Letto 120 × 190 · Libreria L.120 cm',
    specs: [
      'Armadio 6 ante L.275 × H.256 cm con vano porta TV integrato',
      'Letto piazza e mezza L.120 × 190 cm',
      'Libreria L.120 × H.256 cm con scrivania studio integrata',
      'Comodino L.90 cm e moduli componibili sospesi',
    ],
    images: [
      '/images/outlet/cameretta-jazz-1.jpg',
      '/images/outlet/cameretta-jazz-2.jpg',
    ],
  },
];

export function formatEuro(value: number): string {
  const isWhole = Math.abs(value - Math.round(value)) < 0.001;
  const [intPart, decPart] = value.toFixed(isWhole ? 0 : 2).split('.');
  const groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return decPart ? `${groupedInt},${decPart} €` : `${groupedInt} €`;
}

export function getDiscountPercent(listPrice: number | null, outletPrice: number | null): number | null {
  if (!listPrice || !outletPrice || listPrice <= outletPrice) return null;
  return Math.round(((listPrice - outletPrice) / listPrice) * 100);
}

export function getOutletBySlug(slug: string): OutletProduct | undefined {
  return OUTLET_PRODUCTS.find((p) => p.slug === slug);
}
