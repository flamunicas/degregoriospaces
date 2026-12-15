export interface AmbienteTab {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface AmbienteData {
  slug: string;
  number: string;
  name: string;
  shortLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  introHeading: string;
  introBody: string;
  cardImage: string;
  heroImage: string;
  galleryImages: { src: string; alt: string }[];
  brands: string[];
  solutionHeading: string;
  solutions: AmbienteTab[];
  stylesHeading?: string;
  styles?: { title: string; description: string }[];
  extraSection?: {
    eyebrow: string;
    title: string;
    description: string;
    cards: { title: string; subtitle: string; image: string }[];
  };
  ctaTitle: string;
  ctaDescription: string;
  outletCategory: string;
}

export const AMBIENTI: AmbienteData[] = [
  {
    slug: 'cucine',
    number: '01',
    name: 'Cucine',
    shortLabel: 'Cucine',
    heroTitle: 'Progettiamo la cucina dei tuoi sogni con i migliori marchi italiani',
    heroSubtitle:
      'Soluzioni con isola, penisola, lineari o angolari firmate Stosa Cucine e IMAB Concept. Materiali tecnici, ergonomia e progettazione 3D inclusa.',
    introHeading: 'Il cuore architettonico della casa',
    introBody:
      'Ogni cucina che progettiamo nasce dallo studio attento della planimetria, dei flussi di lavoro e della luce naturale. Dalle superfici ultracompatte in gres porcellanato Laminam alle essenze lignee più calde, ti guidiamo nella scelta di ogni anta, piano lavoro ed elettrodomestico integrato.',
    cardImage: '/images/ambienti/cucine.jpg',
    heroImage: '/images/ambienti/cucine-1.jpg',
    galleryImages: [
      { src: '/images/ambienti/cucine-1.jpg', alt: 'Cucina moderna con isola De Gregorio Spaces' },
      { src: '/images/ambienti/cucine-2.jpg', alt: 'Dettaglio finiture e colonne cucina Made in Italy' },
      { src: '/images/ambienti/cucine-moderne.jpg', alt: 'Cucina minimalista con piano lavoro tecnico' },
      { src: '/images/showroom/showroom-2.jpg', alt: 'Esposizione cucine nello showroom di Mignano Montelungo' },
    ],
    brands: ['Stosa Cucine', 'IMAB Concept', 'Electrolux', 'Elica', 'Laminam'],
    solutionHeading: 'Configurazioni e tipologie',
    solutions: [
      {
        id: 'isola',
        label: 'Con isola',
        title: 'Cucine con isola centrale',
        description:
          'Perfette per spazi ampi e open space: l’isola centrale diventa il punto focale della casa, ideale per cucinare, pranzare e socializzare contemporaneamente.',
        highlights: [
          'Piano cottura a induzione o aspirante integrato',
          'Zona snack con sgabelli e contenimento bifacciale',
          'Illuminazione architetturale e vetrine retro-isola',
        ],
        image: '/images/ambienti/cucine-1.jpg',
      },
      {
        id: 'penisola',
        label: 'Penisola',
        title: 'Cucine con penisola',
        description:
          'Una soluzione versatile che ottimizza gli spazi medio-grandi offrendo piano di lavoro aggiuntivo e fungendo da elegante divisorio tra cucina e soggiorno.',
        highlights: [
          'Area snack integrata per la quotidianità',
          'Separazione fluida negli ambienti open space',
          'Equilibrio perfetto tra compattezza e convivialità',
        ],
        image: '/images/showroom/showroom-2.jpg',
      },
      {
        id: 'lineari',
        label: 'Lineari',
        title: 'Cucine lineari',
        description:
          'Ideali per appartamenti e ambienti essenziali: si sviluppano su una singola parete ottimizzando ogni centimetro con basi, pensili e colonne attrezzate.',
        highlights: [
          'Cestoni estraibili ad alta capacità',
          'Colonne dispensa e forno ergonomico',
          'Pulizia visiva con aperture a gola o push-pull',
        ],
        image: '/images/ambienti/cucine-moderne.jpg',
      },
      {
        id: 'angolari',
        label: 'Angolari',
        title: 'Cucine angolari',
        description:
          'Sfruttano due o tre pareti perpendicolari creando un triangolo di lavoro ergonomico tra lavello, piano cottura e frigorifero.',
        highlights: [
          'Meccanismi magic corner e cestelli estraibili',
          'Massima capienza su spazi di medie dimensioni',
          'Continuità visiva dei piani in quarzo, gres o HPL',
        ],
        image: '/images/ambienti/cucine-2.jpg',
      },
      {
        id: 'componibili',
        label: 'Componibili',
        title: 'Cucine componibili personalizzabili',
        description:
          'Ogni cucina è completamente personalizzabile in materiali, finiture, colori, sistemi di apertura, elettrodomestici e attrezzature interne.',
        highlights: [
          'Essenze naturali, laccati opachi, effetto cemento',
          'Top in gres porcellanato, quarzo o HPL stratificato',
          'Progetto 3D fotorealistico con modifiche dedicate',
        ],
        image: '/images/ambienti/cucine.jpg',
      },
    ],
    stylesHeading: 'Stili interpretabili in showroom',
    styles: [
      {
        title: 'Moderne e Minimaliste',
        description:
          'Linee essenziali, ante a filo senza maniglie (gola o push-pull), palette neutre e superfici materiche di nuova generazione.',
      },
      {
        title: 'Contemporanee',
        description:
          'Dialogo tra legno naturale, laccati, vetro fumé, metallo e luci LED integrate per un carattere equilibrato e distintivo.',
      },
      {
        title: 'Classiche ed Eleganti',
        description:
          'Ante a telaio, vetrine, colonne dispensa e dettagli raffinati in legno o laccato per un’eleganza senza tempo.',
      },
      {
        title: 'Rustiche e Country',
        description:
          'Atmosfere calde con legni naturali, ante a doghe, mensole a vista e piani in pietra ideali per casali e ambienti accoglienti.',
      },
    ],
    ctaTitle: 'Cerchi una cucina su misura?',
    ctaDescription:
      'Portaci la planimetria del tuo ambiente: studieremo insieme composizione, finiture ed elettrodomestici con un progetto 3D dedicato.',
    outletCategory: 'Cucine',
  },
  {
    slug: 'zona-giorno',
    number: '02',
    name: 'Zona Giorno',
    shortLabel: 'Zona Giorno',
    heroTitle: 'Arredamento Zona Giorno: living, pareti attrezzate e sala da pranzo Made in Italy',
    heroSubtitle:
      'Progetti modulari per il soggiorno: pareti attrezzate, librerie architettoniche, madie di design, tavoli allungabili e sedute firmate dai migliori marchi italiani.',
    introHeading: 'Equilibrio tra accoglienza e ordine visivo',
    introBody:
      'La zona giorno è lo spazio della condivisione. Progettiamo living coerenti con la cucina e la luce della casa, abbinando contenimento intelligente, trasparenze e superfici in legno, ceramica, marmo e metallo.',
    cardImage: '/images/ambienti/zona-giorno.jpg',
    heroImage: '/images/ambienti/zona-giorno-1.jpg',
    galleryImages: [
      { src: '/images/ambienti/zona-giorno-1.jpg', alt: 'Living contemporaneo con parete attrezzata' },
      { src: '/images/ambienti/zona-giorno-2.jpg', alt: 'Sala da pranzo e complementi living' },
      { src: '/images/ambienti/parete-attrezzata.jpg', alt: 'Parete attrezzata modulare con basi sospese' },
      { src: '/images/showroom/showroom-1.jpg', alt: 'Ambientazione zona giorno nello showroom' },
    ],
    brands: ['Bontempi Casa', 'Zamagna Italia', 'IMAB Concept', 'Doimo', 'Stilfar Italia'],
    solutionHeading: 'Soluzioni modulari per il living',
    solutions: [
      {
        id: 'pareti-attrezzate',
        label: 'Pareti attrezzate',
        title: 'Pareti attrezzate moderne e componibili',
        description:
          'Soluzioni modulari da 2 a 6 metri lineari che integrano mobili TV, basi sospese, pensili, vetrine retroilluminate e boiserie su misura fino a soffitto.',
        highlights: [
          'Infinite combinazioni di legni, laccati opachi e vetro',
          'Passacavi integrati e illuminazione LED d’accento',
          'Adattabilità millimetrica a ogni parete',
        ],
        image: '/images/ambienti/parete-attrezzata.jpg',
      },
      {
        id: 'librerie',
        label: 'Librerie',
        title: 'Librerie a giorno e divisorie',
        description:
          'Leggerezza architettonica per esporre libri, oggetti e collezioni in configurazioni a parete, ad angolo o bifacciali come divisori tra living e ingresso.',
        highlights: [
          'Strutture in metallo verniciato, legno massello o vetro',
          'Configurazioni terra-cielo e bifacciali open space',
          'Vani chiusi integrabili per la massima praticità',
        ],
        image: '/images/ambienti/zona-giorno-1.jpg',
      },
      {
        id: 'madie-tavoli',
        label: 'Madie e Tavoli',
        title: 'Madie, consolle e tavoli di design',
        description:
          'Elementi protagonisti della sala da pranzo e del soggiorno: madie con ante battenti o scorrevoli e tavoli allungabili in ceramica, marmo e legno.',
        highlights: [
          'Piani in ceramica effetto marmo, legno o cristallo',
          'Meccanismi allungabili fino a 16 posti',
          'Guide ammortizzate e finiture coordinate al living',
        ],
        image: '/images/ambienti/zona-giorno-2.jpg',
      },
    ],
    ctaTitle: 'Cerchi un living su misura?',
    ctaDescription:
      'Studiamo volumi, palette cromatiche e punti luce del tuo soggiorno con una consulenza personalizzata in showroom.',
    outletCategory: 'Zona Giorno',
  },
  {
    slug: 'divani',
    number: '03',
    name: 'Divani',
    shortLabel: 'Divani & Poltrone',
    heroTitle: 'Divani e poltrone progettati per il tuo comfort quotidiano',
    heroSubtitle:
      'Rivenditori autorizzati Doimo Salotti, Felis, Marinelli Home e Biel. Imbottiti artigianali in tessuto antimacchia sfoderabile o vera pelle italiana.',
    introHeading: 'Sartorialità italiana da provare dal vivo',
    introBody:
      'Un divano si sceglie sedendosi, testando la profondità della seduta e toccando la trama dei rivestimenti. Nel nostro showroom puoi provare decine di configurazioni, meccanismi relax e campionari tessili e in pelle.',
    cardImage: '/images/ambienti/divani.jpg',
    heroImage: '/images/ambienti/divani-1.jpg',
    galleryImages: [
      { src: '/images/ambienti/divani-1.jpg', alt: 'Divano lineare componibile in tessuto' },
      { src: '/images/ambienti/divani-2.jpg', alt: 'Salotto con penisola e chaise longue' },
      { src: '/images/ambienti/divani-pelle.jpg', alt: 'Divano in pelle pieno fiore Made in Italy' },
      { src: '/images/home/hero-living.jpg', alt: 'Area salotti nello showroom De Gregorio Spaces' },
    ],
    brands: ['Doimo Salotti', 'Felis', 'Marinelli Home', 'Biel', 'SB Milano'],
    solutionHeading: 'Tipologie e configurazioni',
    solutions: [
      {
        id: 'lineari',
        label: 'Lineari',
        title: 'Divani lineari 2, 3 o 4 posti',
        description:
          'Proporzioni equilibrate e braccioli personalizzabili per adattarsi sia ad ambienti raccolti sia a grandi saloni contemporanei.',
        highlights: [
          'Sedute ergonomiche con imbottiture a densità differenziata',
          'Piedini alti di design o basi a terra',
          'Poggiatesta reclinabili e sedute scorrevoli',
        ],
        image: '/images/ambienti/divani-1.jpg',
      },
      {
        id: 'penisola',
        label: 'Penisola & Chaise',
        title: 'Divani con penisola e chaise longue',
        description:
          'Pensati per il relax condiviso, offrono ampia distensione e spesso integrano vani contenitore o meccanismi relax elettrici.',
        highlights: [
          'Penisola destra, sinistra o reversibile',
          'Versioni Big Motion e relax motorizzato',
          'Perfetti per definire l’area conversazione negli open space',
        ],
        image: '/images/ambienti/divani-2.jpg',
      },
      {
        id: 'componibili',
        label: 'Componibili',
        title: 'Divani modulari e componibili',
        description:
          'Elementi angolari, pouf e sedute terminali combinabili liberamente per assecondare qualsiasi architettura del soggiorno.',
        highlights: [
          'Configurazione su misura al centimetro',
          'Pouf coordinati e tavolini integrati',
          'Rivestimenti completamente sfoderabili',
        ],
        image: '/images/ambienti/divani.jpg',
      },
      {
        id: 'divani-letto',
        label: 'Divani letto',
        title: 'Divani letto per uso quotidiano',
        description:
          'Estetica indistinguibile da un divano di design, con apertura rapida e materassi alti ad alto comfort per ospiti o utilizzo giornaliero.',
        highlights: [
          'Rete elettrosaldata e materassi fino a 18 cm',
          'Apertura a ribalta senza rimuovere i cuscini',
          'Tessuti idrorepellenti, antimacchia e lavabili',
        ],
        image: '/images/ambienti/divani-pelle.jpg',
      },
    ],
    stylesHeading: 'Rivestimenti e materiali',
    styles: [
      {
        title: 'Tessuti tecnici e naturali',
        description:
          'Ampia gamma di tessuti completamente sfoderabili, idrorepellenti, antimacchia, velluti morbidi e lini tramati facili da lavare.',
      },
      {
        title: 'Vera pelle italiana',
        description:
          'Pelli selezionate conciate in Italia, traspiranti e destinate a valorizzarsi nel tempo con un’estetica calda e materica.',
      },
    ],
    ctaTitle: 'Trova il divano perfetto per il tuo salotto',
    ctaDescription:
      'Vieni a provare sedute, schienali e tessuti direttamente nel nostro showroom in Via Casilina 40, Mignano Montelungo CE 81049.',
    outletCategory: 'Divani & Poltrone',
  },
  {
    slug: 'zona-notte',
    number: '04',
    name: 'Zona Notte',
    shortLabel: 'Zona Notte',
    heroTitle: 'Arredamento Zona Notte: camere matrimoniali, armadi e sistemi di riposo',
    heroSubtitle:
      'Letti tessili o in legno massello, cabine armadio su misura, gruppi notte e materassi certificati come rivenditore autorizzato Magniflex.',
    introHeading: 'Armonia, quiete e contenimento su misura',
    introBody:
      'Progettiamo la camera da letto come un rifugio equilibrato: armadiature a tutta altezza, letti con vano contenitore o testiere sartoriali, comodini e comò coordinati e sistemi di riposo ergonomici per rigenerare corpo e mente.',
    cardImage: '/images/ambienti/zona-notte.jpg',
    heroImage: '/images/ambienti/zona-notte-1.jpg',
    galleryImages: [
      { src: '/images/ambienti/zona-notte-1.jpg', alt: 'Camera matrimoniale moderna Made in Italy' },
      { src: '/images/ambienti/zona-notte-2.jpg', alt: 'Armadiatura scorrevole e gruppo notte' },
      { src: '/images/ambienti/zona-notte.jpg', alt: 'Letto imbottito e illuminazione calda' },
      { src: '/images/ambienti/materassi.jpg', alt: 'Sistemi di riposo e materassi Magniflex' },
    ],
    brands: ['Fasolin', 'IMAB Concept', 'Doimo', 'Magniflex', 'Felis'],
    solutionHeading: 'Soluzioni per la zona notte',
    solutions: [
      {
        id: 'camere',
        label: 'Camere complete',
        title: 'Camere da letto matrimoniali',
        description:
          'Composizioni coordinate in legno massello, essenze moderne o laccati opachi che uniscono estetica calma e funzionalità quotidiana.',
        highlights: [
          'Letti imbottiti, in legno massello o con contenitore',
          'Testiere con illuminazione integrata e prese discrete',
          'Finiture calde personalizzabili al dettaglio',
        ],
        image: '/images/ambienti/zona-notte-1.jpg',
      },
      {
        id: 'armadi',
        label: 'Armadi e Cabine',
        title: 'Armadi battenti, scorrevoli e cabine armadio',
        description:
          'Sistemi di contenimento progettati al millimetro per sfruttare nicchie, soffitti e pareti intere con attrezzature interne su misura.',
        highlights: [
          'Ante scorrevoli complanari, battenti o in vetro fumé',
          'Cassettiere interne, servetti, luci LED con sensore',
          'Cabine armadio angolari o lineari personalizzate',
        ],
        image: '/images/ambienti/zona-notte-2.jpg',
      },
      {
        id: 'gruppo-notte',
        label: 'Gruppo notte',
        title: 'Comò, comodini e complementi',
        description:
          'Elementi coordinati o a contrasto materico con guide ammortizzate, top in ceramica o legno e specchiere architetturali.',
        highlights: [
          'Cassetti con chiusura rallentata soft-close',
          'Moduli sfalsati e composizioni sospese',
          'Specchiere, panche e poltroncine da camera',
        ],
        image: '/images/ambienti/zona-notte.jpg',
      },
    ],
    extraSection: {
      eyebrow: 'RIVENDITORE AUTORIZZATO MAGNIFLEX',
      title: 'Il benessere del riposo certificato Made in Italy',
      description:
        'Nel nostro showroom trovi la collezione di materassi e topper Magniflex: qualità italiana certificata, materiali innovativi e tecnologie traspiranti per sostenere correttamente la colonna vertebrale ogni notte.',
      cards: [
        {
          title: 'Materassi Magniflex',
          subtitle: 'Memory foam traspiranti, molle insacchettate e soluzioni ergonomiche da provare in showroom.',
          image: '/images/ambienti/materassi.jpg',
        },
        {
          title: 'Topper & Guanciali',
          subtitle: 'Correttori di comfort e accessori studiati per migliorare traspirazione e sostegno del riposo.',
          image: '/images/ambienti/topper.jpg',
        },
      ],
    },
    ctaTitle: 'Progetta la tua camera da letto su misura',
    ctaDescription:
      'Dall’armadiatura al materasso perfetto: vieni in showroom per toccare materiali e testare il comfort.',
    outletCategory: 'Zona Notte',
  },
  {
    slug: 'camerette',
    number: '05',
    name: 'Camerette',
    shortLabel: 'Camerette',
    heroTitle: 'Camerette progettate per crescere insieme ai tuoi figli',
    heroSubtitle:
      'Soluzioni sicure, ergonomiche e trasformabili firmate DoimoCityLine e Colombini Casa: lineari, a ponte, a castello, a soppalco e modulari.',
    introHeading: 'Una cameretta, mille possibilità nel tempo',
    introBody:
      'Lo spazio dei bambini e dei ragazzi cambia velocemente tra gioco, studio e relax. Progettiamo composizioni modulari con vernici atossiche, spigoli protetti e grandi capacità contenitive per accompagnarli dall’infanzia all’università.',
    cardImage: '/images/ambienti/camerette.jpg',
    heroImage: '/images/ambienti/camerette-1.jpg',
    galleryImages: [
      { src: '/images/ambienti/camerette-1.jpg', alt: 'Cameretta moderna con zona studio' },
      { src: '/images/ambienti/camerette-lineare.jpg', alt: 'Cameretta lineare luminosa' },
      { src: '/images/ambienti/camerette.jpg', alt: 'Composizione cameretta modulare Made in Italy' },
      { src: '/images/outlet/cameretta-jazz-1.jpg', alt: 'Cameretta completa con armadio e scrivania integrata' },
    ],
    brands: ['DoimoCityLine', 'Colombini Casa', 'IMAB Concept'],
    solutionHeading: 'Configurazioni per ogni spazio',
    solutions: [
      {
        id: 'lineari',
        label: 'Lineari',
        title: 'Camerette lineari',
        description:
          'Soluzioni essenziali e luminose che lasciano ampio spazio libero al centro della stanza per il gioco e lo studio.',
        highlights: [
          'Letto singolo o piazza e mezza con cassettoni',
          'Scrivania ampia con librerie pensili',
          'Palette neutre o cromatiche personalizzabili',
        ],
        image: '/images/ambienti/camerette-lineare.jpg',
      },
      {
        id: 'ponte',
        label: 'A ponte',
        title: 'Camerette a ponte',
        description:
          'Sfruttano lo sviluppo verticale sopra il letto per concentrare armadiatura e contenimento su una sola parete.',
        highlights: [
          'Massimo contenimento in stanze compatte',
          'Possibilità di secondo letto estraibile',
          'Librerie terminali e scrittoi integrati',
        ],
        image: '/images/outlet/cameretta-ponte-1.jpg',
      },
      {
        id: 'soppalco',
        label: 'Soppalco & Castello',
        title: 'Letti a castello e a soppalco',
        description:
          'Ideali per due fratelli o per ricavare una cabina armadio o una zona studio completa sotto il letto superiore.',
        highlights: [
          'Scale contenitore sicure con gradini antisdrucciolo',
          'Protezioni anticaduta certificate',
          'Meccanismi assistiti per rifare il letto con facilità',
        ],
        image: '/images/ambienti/camerette-1.jpg',
      },
      {
        id: 'modulari',
        label: 'Modulari',
        title: 'Camerette evolutive e modulari',
        description:
          'Elementi riconfigurabili che si adattano al passaggio dalla cameretta per bambini alla stanza studio per ragazzi.',
        highlights: [
          'Materiali resistenti ai graffi e facili da pulire',
          'Progetto 3D per verificare spazi di passaggio e luce',
          'Ergonomia certificata per lo studio quotidiano',
        ],
        image: '/images/ambienti/camerette.jpg',
      },
    ],
    ctaTitle: 'Cerchi una cameretta su misura?',
    ctaDescription:
      'Portaci le misure della stanza: progettiamo insieme una cameretta sicura, capiente e pensata per durare negli anni.',
    outletCategory: 'Camerette',
  },
  {
    slug: 'bagni',
    number: '06',
    name: 'Bagni',
    shortLabel: 'Arredo Bagno',
    heroTitle: 'Design e funzionalità per il tuo bagno su misura',
    heroSubtitle:
      'Dalla planimetria al dettaglio: mobili bagno sospesi o a terra, lavabi integrati, specchi retroilluminati e materiali resistenti all’umidità.',
    introHeading: 'Benessere quotidiano e precisione materica',
    introBody:
      'Il bagno contemporaneo è uno spazio di rigenerazione in cui ogni centimetro conta. Progettiamo mobili su misura, basi cannettate o laccate, top in gres, mineralmarmo o legno trattato e specchiere illuminate per unire estetica pulita e massima praticità.',
    cardImage: '/images/ambienti/bagni.jpg',
    heroImage: '/images/ambienti/bagni-banner.jpg',
    galleryImages: [
      { src: '/images/ambienti/bagni-1.jpg', alt: 'Mobile bagno doppio lavabo con specchi retroilluminati' },
      { src: '/images/ambienti/bagni-2.jpg', alt: 'Mobile bagno in legno scuro cannettato con specchio tondo' },
      { src: '/images/ambienti/bagni.jpg', alt: 'Arredo bagno contemporaneo su misura' },
      { src: '/images/ambienti/bagni-banner.jpg', alt: 'Dettagli finiture arredo bagno De Gregorio Spaces' },
    ],
    brands: ['Finiture Made in Italy', 'Top in Gres & Mineralmarmo', 'Illuminazione LED'],
    solutionHeading: 'Il nostro approccio all’arredo bagno',
    solutions: [
      {
        id: 'planimetria',
        label: 'Dalla planimetria',
        title: 'Dalla planimetria al dettaglio',
        description:
          'Analizziamo gli ingombri, gli scarichi e la luce del bagno per studiare composizioni sospese, a terra o con doppio lavabo calibrate al centimetro.',
        highlights: [
          'Basi contenitive con cassetti attrezzati salva-sifone',
          'Colonne lavanderia e moduli salvaspazio',
          'Verifica tecnica delle predisposizioni idrauliche',
        ],
        image: '/images/ambienti/bagni-1.jpg',
      },
      {
        id: 'materiali',
        label: 'Scelta dei materiali',
        title: 'Materiali pensati per resistere nel tempo',
        description:
          'Selezioniamo superfici idrorepellenti, legni cannettati trattati, gres porcellanato, resine e specchi con illuminazione perimetrale anti-appannamento.',
        highlights: [
          'Lavabi d’appoggio, integrati o sottopiano',
          'Finiture opache soft-touch, essenze e texture cannettate',
          'Specchi retroilluminati LED con accensione touch',
        ],
        image: '/images/ambienti/bagni-2.jpg',
      },
    ],
    ctaTitle: 'Progetta con noi il tuo bagno',
    ctaDescription:
      'Vieni in showroom per valutare materiali, lavabi e finiture e ricevere un progetto su misura per il tuo bagno.',
    outletCategory: 'Tutti',
  },
];

export function getAmbienteBySlug(slug: string): AmbienteData | undefined {
  return AMBIENTI.find((a) => a.slug === slug);
}
