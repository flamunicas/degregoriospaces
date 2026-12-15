export const SITE_INFO = {
  name: 'De Gregorio Spaces',
  legalEntity: 'Tarquinio De Gregorio',
  tagline: 'Spazi che parlano di te',
  heroEyebrow: 'Via Casilina 40, Mignano Montelungo CE 81049 · Oltre 50 anni di esperienza',
  address: 'Via Casilina 40, Mignano Montelungo CE 81049',
  addressStreet: 'Via Casilina 40',
  addressCity: 'Mignano Montelungo CE 81049',
  legalAddress: 'Via Casilina 40, Mignano Montelungo CE 81049',
  phoneDisplay: '0823 905 078',
  phoneHref: 'tel:+390823905078',
  email: 'info@degregoriospaces.it',
  emailHref: 'mailto:info@degregoriospaces.it',
  showroomSqm: '1.400 mq',
  yearsExperience: '+50 anni',
  generations: '3 generazioni',
  instagram: 'https://www.instagram.com/degregoriospaces/',
  facebook: 'https://www.facebook.com/degregoriospaces',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Via%20Casilina%2040%2C%20Mignano%20Montelungo%20CE%2081049&t=m&z=13&output=embed&iwloc=near',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Via+Casilina+40%2C+Mignano+Montelungo+CE+81049',
  hoursNote: 'Lun – Sab · Riceviamo in showroom anche su appuntamento dedicato',
  parkingNote: 'Ampio parcheggio privato gratuito riservato ai clienti',
};

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  verticalCaption: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'living',
    title: 'Spazi che parlano di te',
    subtitle:
      'Showroom di oltre 1.400 mq a Mignano Montelungo. Tre generazioni dedicate all’arredamento Made in Italy e alla progettazione 3D su misura.',
    verticalCaption: 'VIA CASILINA 40 · MIGNANO MONTELUNGO CE 81049 · 1.400 MQ',
    ctaLabel: 'Scopri lo showroom',
    ctaHref: '/showroom',
    image: '/images/home/hero-living.jpg',
    imageAlt: 'Ambientazione living con divani in velluto nello showroom De Gregorio Spaces',
  },
  {
    id: 'cucine',
    title: 'Cucine su misura',
    subtitle:
      'Rivenditori autorizzati Stosa Cucine e IMAB Concept. Isole scultoree, penisole e soluzioni componibili progettate attorno al tuo modo di vivere.',
    verticalCaption: 'STOSA CUCINE · IMAB CONCEPT · PROGETTAZIONE 3D',
    ctaLabel: 'Esplora le cucine',
    ctaHref: '/ambienti/cucine',
    image: '/images/showroom/showroom-2.jpg',
    imageAlt: 'Esposizione cucina moderna in legno caldo e bronzo nello showroom De Gregorio Spaces',
  },
  {
    id: 'divani',
    title: 'Living & Divani',
    subtitle:
      'Pareti attrezzate, madie contemporanee e salotti firmati Doimo Salotti, Felis, Bontempi Casa e Marinelli Home.',
    verticalCaption: 'DOIMO SALOTTI · FELIS · MARINELLI HOME · BONTEMPI',
    ctaLabel: 'Scopri i divani',
    ctaHref: '/ambienti/divani',
    image: '/images/ambienti/divani.jpg',
    imageAlt: 'Divano contemporaneo di design italiano per la zona living',
  },
  {
    id: 'zona-notte',
    title: 'Zona Notte',
    subtitle:
      'Camere matrimoniali, cabine armadio, camerette modulari e sistemi di riposo certificati come rivenditori autorizzati Magniflex.',
    verticalCaption: 'CAMERE · CABINE ARMADIO · RIVENDITORE MAGNIFLEX',
    ctaLabel: 'Esplora la zona notte',
    ctaHref: '/ambienti/zona-notte',
    image: '/images/ambienti/zona-notte.jpg',
    imageAlt: 'Camera da letto moderna Made in Italy con armadiatura su misura',
  },
];

export const VALUE_PILLARS = [
  {
    index: '01',
    title: 'I migliori marchi',
    description: 'Rivenditori autorizzati di eccellenze certificate Made in Italy.',
  },
  {
    index: '02',
    title: 'Progettazione su misura',
    description: 'Rilievo misure, planimetria e render 3D fotorealistici inclusi.',
  },
  {
    index: '03',
    title: 'Esperienza +50 anni',
    description: 'Tre generazioni di consulenza e cultura dell’abitare.',
  },
  {
    index: '04',
    title: 'Assistenza pre e post vendita',
    description: 'Montaggio interno specializzato e supporto continuo nel tempo.',
  },
];

export interface ProcessStep {
  id: string;
  number: string;
  shortTitle: string;
  fullTitle: string;
  description: string;
  deliverable: string;
  image: string;
  imageAlt: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'ascolto',
    number: '01',
    shortTitle: 'Ascolto e Analisi',
    fullTitle: 'Ascolto, stile e analisi degli spazi',
    description:
      'Raccogliamo le tue esigenze, lo stile che preferisci e le caratteristiche della tua casa per trasformare ogni ambiente in uno spazio funzionale e armonioso.',
    deliverable: 'Brief personalizzato & moodboard materiali',
    image: '/images/progettazione/step-1.jpg',
    imageAlt: 'Consulenza e selezione finiture presso De Gregorio Spaces',
  },
  {
    id: 'render-3d',
    number: '02',
    shortTitle: 'Rendering 3D',
    fullTitle: 'Progetto 3D fotorealistico incluso',
    description:
      'Realizziamo proposte su misura con render fotorealistici che ti permettono di visualizzare luce, colori e volumi prima dell’acquisto, con modifiche fino al risultato ideale.',
    deliverable: 'Planimetrie quotate & viste 3D realistiche',
    image: '/images/progettazione/banner.jpg',
    imageAlt: 'Progettazione tridimensionale su schermo CAD in studio',
  },
  {
    id: 'sopralluogo',
    number: '03',
    shortTitle: 'Sopralluogo Tecnico',
    fullTitle: 'Rilievo misure e verifiche in cantiere',
    description:
      'Dopo l’approvazione del progetto effettuiamo un sopralluogo tecnico per verificare misure millimetriche, punti luce e predisposizioni impiantistiche.',
    deliverable: 'Schede tecniche impianti & controllo misure',
    image: '/images/progettazione/step-2.jpg',
    imageAlt: 'Verifica tecnica della planimetria e rilievo architettonico',
  },
  {
    id: 'montaggio',
    number: '04',
    shortTitle: 'Montaggio & Post-Vendita',
    fullTitle: 'Installazione specializzata e assistenza continua',
    description:
      'I nostri tecnici specializzati installano ogni arredo con precisione, rispettando le date concordate, lasciando gli ambienti puliti e garantendo assistenza continua nel tempo.',
    deliverable: 'Consegna chiavi in mano & garanzia assistita',
    image: '/images/progettazione/step-3.jpg',
    imageAlt: 'Ambiente arredato finito e collaudato dai tecnici De Gregorio Spaces',
  },
];

export const DIRECTIONS = [
  {
    city: 'Cassino',
    time: '15 – 20 min',
    route: 'Diretto tramite SS6 (Via Casilina) verso sud',
  },
  {
    city: 'Venafro & Isernia',
    time: '15 – 30 min',
    route: 'Tramite SS85 Venafrana e innesto SS6 Via Casilina',
  },
  {
    city: 'Caserta',
    time: '35 – 45 min',
    route: 'Autostrada A1 uscita Caianello, poi SS6 direzione Mignano Montelungo',
  },
  {
    city: 'Frosinone',
    time: '45 – 60 min',
    route: 'Autostrada A1 uscita San Vittore, poi SS6 direzione Mignano Montelungo',
  },
  {
    city: 'Napoli',
    time: '65 – 70 min',
    route: 'Autostrada A1 uscita Caianello, poi SS6 direzione Mignano Montelungo',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Quali ambienti arredate?',
    answer:
      'Arrediamo ogni ambiente della casa: cucine, zona giorno (soggiorni, living, pareti attrezzate, sale da pranzo), divani e poltrone, zona notte (camere matrimoniali, armadi, cabine armadio), camerette e bagni su misura.',
  },
  {
    question: 'Dove si trova lo showroom e quanto è grande?',
    answer:
      'Il nostro showroom di oltre 1.400 mq si trova in Via Casilina 40, Mignano Montelungo CE 81049, con ampio parcheggio gratuito. È facilmente raggiungibile da Cassino (15–20 min), Venafro (15 min), Caserta (35–45 min) e Frosinone (45–60 min).',
  },
  {
    question: 'Offrite il servizio di progettazione 3D?',
    answer:
      'Sì, la progettazione 3D su misura è inclusa nel servizio per tutti gli ambienti. Il nostro team realizza planimetrie e render fotorealistici che ti permettono di visualizzare il risultato finale prima dell’ordine.',
  },
  {
    question: 'Quali marchi trattate?',
    answer:
      'Siamo rivenditori autorizzati dei migliori brand Made in Italy, tra cui Stosa Cucine, IMAB Concept, Doimo Salotti, DoimoCityLine, Felis, Bontempi Casa, Marinelli Home, Zamagna Italia, Stilfar Italia, Colombini Casa, Fasolin e Magniflex.',
  },
  {
    question: 'Quanto costa arredare una casa completa?',
    answer:
      'Il budget dipende da dimensioni, materiali, elettrodomestici e finiture scelte. Offriamo soluzioni calibrate su diverse fasce di investimento mantenendo sempre la qualità Made in Italy. Richiedi un preventivo personalizzato gratuito in showroom.',
  },
  {
    question: 'Offrite soluzioni di finanziamento?',
    answer:
      'Sì, offriamo piani di finanziamento personalizzati con rate mensili comode e trasparenti. Accettiamo inoltre pagamenti tramite carta di credito e bonifico bancario.',
  },
  {
    question: 'Quali sono i tempi di consegna?',
    answer:
      'I tempi variano in base alla tipologia di arredo e al grado di personalizzazione del progetto. In fase di consulenza e ordine ti forniamo sempre una data di consegna chiara e concordata. Per i prodotti in Outlet la disponibilità è immediata.',
  },
  {
    question: 'Il montaggio e l’assistenza post-vendita sono inclusi?',
    answer:
      'Sì, il montaggio professionale eseguito dai nostri tecnici specializzati è parte integrante del servizio, così come l’assistenza continua pre e post vendita.',
  },
];
