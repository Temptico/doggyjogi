/**
 * All visible copy of the site, Slovenian (default) and Croatian, in one place.
 * Placeholders in curly braces ({name}, {size}, ...) are filled with fill(). Numbers, prices, sizes and dates
 * come from src/config.ts, never from here.
 *
 * House rules: plain hyphens only (no en/em dashes), no invented reviews or numbers, no health promises
 * ("zdravi", "odpravi bolečino", "priporočajo veterinarji" are not allowed). Always "DoggyJogi", never "Jogi".
 */
import type { Lang } from './config.ts'

export interface Section {
  h: string
  p: string[]
}

const sl = {
  meta: {
    homeTitle: 'DoggyJogi - ortopedska postelja za večje in starejše pse',
    homeDescription:
      'Memory pena, vodoodporna notranja prevleka in zunanja prevleka, ki se pere na 60 °C. Rezerviraj mesto na čakalni listi, prvih 100 dobi 10 % popusta ob lansiranju.',
    privacyTitle: 'Politika zasebnosti - DoggyJogi',
    privacyDescription: 'Kako DoggyJogi obdeluje osebne podatke s čakalne liste in katere piškotke uporablja.',
    thanksTitle: 'Hvala za prijavo - DoggyJogi',
    thanksDescription: 'Tvoje mesto na čakalni listi DoggyJogi je rezervirano.',
    notFoundTitle: 'Stran ne obstaja - DoggyJogi',
    ogEyebrow: 'Čakalna lista',
    ogTitle: 'Postelja, na kateri se tvoj pes res naspi.',
  },
  nav: {
    skip: 'Na vsebino',
    cta: 'Rezerviraj mesto',
    language: 'Jezik',
    home: 'DoggyJogi, domača stran',
  },
  hero: {
    eyebrow: 'Ortopedska postelja za večje in starejše pse',
    title: 'Postelja, na kateri se tvoj pes res naspi.',
    subtitle:
      'Memory pena, ki razbremeni pritisk na sklepe. Vodoodporna notranja prevleka, da urin ne pride do pene. Zunanja prevleka, ki jo opereš na {temp} °C.',
    cta: 'Rezerviraj svoje mesto',
    earlyBird: 'Prvih {count} na čakalni listi dobi {percent} % popusta ob lansiranju.',
    imageAlt: 'Velik pes spi na postelji DoggyJogi',
    placeholder: 'Tu pride hero fotografija: velik pes na postelji DoggyJogi',
  },
  problem: {
    title: 'Zakaj večji psi slabo spijo',
    items: [
      {
        title: 'Trda tla pritiskajo na komolce in kolke',
        text: 'Velik pes na tleh ali na tanki blazini nosi vso težo na nekaj točkah. Zato se pogosto obrača in težko najde udoben položaj.',
      },
      {
        title: 'Postelje, ki se po nekaj mesecih sploščijo',
        text: 'Mehka polnila se pod težo večjega psa hitro sesedejo. Po nekaj mesecih pes spet leži skoraj na tleh.',
      },
      {
        title: 'Urin in vonj, ki se vpijeta v peno',
        text: 'Ko tekočina pride do pene, vonja ne opereš več. Takrat ostane samo še nova postelja.',
      },
    ],
  },
  solution: {
    title: 'Kako je narejena postelja DoggyJogi',
    lead: 'Štiri stvari, ki skupaj dajo posteljo za velikega psa.',
    items: [
      {
        title: 'Dve plasti pene',
        text: 'Zgoraj memory pena, ki se prilagodi telesu in razbremeni pritisk. Spodaj nosilna visokoelastična pena, ki drži obliko in oporo sklepom.',
      },
      {
        title: 'Prevleka "zimski plašč"',
        text: 'Notranja vodoodporna prevleka v celoti obda peno, zato urin ne pride do nje. Zunanja prevleka iz mehkega velurja se sname in pere na {temp} °C.',
      },
      {
        title: 'Protizdrsno dno',
        text: 'Spodnja stran zunanje prevleke je iz trpežnega protizdrsnega materiala, da postelja ne drsi po ploščicah ali parketu.',
      },
      {
        title: 'Ločen U-rob',
        text: 'Rob na treh straneh za naslon glave, ki ga kupiš kot dodatek. Vzmetnica se položi na dno roba, zato ne zdrsne iz njega.',
      },
    ],
  },
  quiz: {
    eyebrow: 'Kviz',
    title: 'Katera velikost je prava za tvojega psa?',
    lead: 'Šest kratkih vprašanj. Na koncu dobiš priporočeno velikost in rezerviraš svoje mesto.',
    progress: 'Korak {step} od {total}',
    back: 'Nazaj',
    next: 'Naprej',
    skip: 'Preskoči',
    showResult: 'Pokaži rezultat',
    pick: 'Izberi eno možnost.',
    noScript: 'Za kviz potrebuješ JavaScript. Na čakalno listo se lahko prijaviš tudi brez njega, v obrazcu spodaj.',
    name: { label: 'Kako je ime tvojemu psu?', hint: 'Neobvezno. Uporabimo ga samo v rezultatu.', placeholder: 'npr. Rex' },
    breed: {
      label: 'Katere pasme je?',
      hint: 'Začni pisati in izberi s seznama, ali vpiši svojo.',
      placeholder: 'npr. labradorec',
      list: [
        'Akita',
        'Aljaški malamut',
        'Ameriški stafordširski terier',
        'Angleški buldog',
        'Angleški koker španjel',
        'Avstralski ovčar',
        'Belgijski ovčar',
        'Bernski planšar',
        'Bigl',
        'Boksar',
        'Border koli',
        'Bulmastif',
        'Cane corso',
        'Dalmatinec',
        'Doberman',
        'Francoski buldog',
        'Irski seter',
        'Kraški ovčar',
        'Labradorec',
        'Leonberger',
        'Madžarska vižla',
        'Nemška doga',
        'Nemški kratkodlaki ptičar',
        'Nemški ovčar',
        'Novofundlandec',
        'Rotvajler',
        'Samojed',
        'Sibirski haski',
        'Šarplaninec',
        'Švicarski beli ovčar',
        'Tornjak',
        'Vajmarski ptičar',
        'Zlati prinašalec',
        'Mešanec',
      ],
    },
    weight: { label: 'Koliko tehta?', hint: 'Premakni drsnik. Če ne veš natančno, oceni.', unit: 'kg' },
    age: {
      label: 'Koliko je star?',
      options: { puppy: 'Mladiček', adult: 'Odrasel', senior: 'Starejši (7+ let)' },
    },
    sleep: {
      label: 'Kako najraje spi?',
      options: { stretched: 'Stegnjen', curled: 'Zvit v klobčič', both: 'Oboje' },
    },
    joints: {
      label: 'Ima težave s sklepi ali gibanjem?',
      options: { yes: 'Da', no: 'Ne', unsure: 'Ne vem' },
    },
    result: {
      eyebrow: 'Tvoj rezultat',
      titleNamed: 'Idealna postelja za {name} je velikost {size}',
      title: 'Idealna postelja za tvojega psa je velikost {size}',
      facts: '{length} x {width} cm, za pse {weight}.',
      reasonWeight: 'Pri {kg} kg je to velikost, ki jo predvidevamo za to težo.',
      reasonUpsized:
        'Pri {kg} kg je blizu zgornje meje manjše velikosti, in ker rad spi stegnjen, priporočamo eno številko večjo, da ima dovolj prostora.',
      bolster:
        'Ker je starejši ali ima težave z gibanjem, priporočamo tudi ločen U-rob: daje oporo za glavo in rob, ob katerega se lahko nasloni.',
      smallTitle: 'Za manjše pse postelje še pripravljamo.',
      smallText:
        'Pri {kg} kg je tvoj pes manjši od naše najmanjše velikosti M (od 15 kg). Prijavi se vseeno: ko bo na voljo manjša velikost, izveš prvi.',
      imageAlt: 'Postelja DoggyJogi velikosti {size}',
      placeholder: 'Tu pride fotografija postelje velikosti {size}',
      formTitle: 'Rezerviraj svoje mesto na čakalni listi',
      restart: 'Reši kviz znova',
    },
  },
  sizes: {
    title: 'Velikosti in cene',
    lead: 'Trdota pene je prilagojena velikosti, zato večja postelja daje večjemu psu enako oporo.',
    caption: 'Velikosti postelje DoggyJogi',
    colSize: 'Velikost',
    colDims: 'Mere',
    colWeight: 'Teža psa',
    colPrice: 'Cena',
    from: 'od {price}',
    weightRange: '{min}-{max} kg',
    weightOpen: '{min}+ kg',
    bolsterTitle: 'Ločen U-rob (dodatek)',
    bolsterText: 'Naslon na treh straneh, za vse tri velikosti.',
    note: 'Končne cene objavimo pred lansiranjem. Prvih {count} na čakalni listi dobi {percent} % popusta.',
  },
  how: {
    title: 'Kako deluje',
    steps: [
      { title: 'Pride vakumirano in zvito', text: 'Postelja pride stisnjena v kompaktnem paketu iz skladišča v EU.' },
      { title: 'Razviješ jo', text: 'Odpreš paket, odstraniš folijo in posteljo položiš na tla.' },
      { title: 'Po {hours} urah je pripravljena', text: 'Pena se v tem času razširi do končne oblike.' },
    ],
  },
  faq: {
    title: 'Pogosta vprašanja',
    items: [
      {
        q: 'Kako se postelja pere?',
        a: 'Zunanjo prevleko snameš in opereš v pralnem stroju na {temp} °C. Notranja vodoodporna prevleka ostane na peni in jo varuje pred tekočino.',
      },
      {
        q: 'Kako izberem pravo velikost?',
        a: 'Najlažje s kvizom na tej strani. Vodilo: do 25 kg velikost M, od 25 do 40 kg velikost L, nad 40 kg velikost XL. Če pes rad spi stegnjen in je blizu zgornje meje, izberi eno večjo.',
      },
      {
        q: 'Kdaj bo DoggyJogi na voljo?',
        a: 'Lansiranje načrtujemo za {launch}. Kdor je na čakalni listi, izve prvi, prvih {count} pa dobi {percent} % popusta.',
      },
      {
        q: 'Kako poteka dostava?',
        a: 'Postelja pride vakumirana in zvita iz skladišča v EU. Cene in roke dostave objavimo ob lansiranju.',
      },
      {
        q: 'Ali lahko velikost pozneje zamenjam?',
        a: 'Prijava na čakalno listo ni naročilo in te ne zavezuje k nakupu, zato lahko ob naročilu izbereš katerokoli velikost. Pogoje menjave po nakupu objavimo ob lansiranju.',
      },
    ],
  },
  final: {
    title: 'Rezerviraj svoje mesto',
    text: 'Prijava je brezplačna in te ne zavezuje k nakupu. Ob lansiranju ti pišemo, prvih {count} dobi {percent} % popusta.',
  },
  form: {
    email: 'E-naslov',
    emailPlaceholder: 'ime@primer.si',
    name: 'Tvoje ime',
    optional: '(neobvezno)',
    consent: 'Strinjam se s prejemanjem e-pošte o lansiranju in popustu.',
    privacyLink: 'Politika zasebnosti',
    submit: 'Rezerviraj svoje mesto',
    sending: 'Pošiljam ...',
    honeypot: 'Pusti to polje prazno',
    errors: {
      email: 'Vpiši veljaven e-naslov.',
      consent: 'Za prijavo potrdi, da želiš prejemati e-pošto.',
      server: 'Prijava ni uspela. Poskusi znova čez nekaj trenutkov.',
      rate: 'Preveč poskusov. Poskusi znova čez nekaj minut.',
    },
  },
  thanks: {
    title: 'Hvala, tvoje mesto je rezervirano.',
    text: 'Ko bo DoggyJogi na voljo ({launch}), ti pišemo na tvoj e-naslov.',
    discount: 'Če si med prvimi {count}, dobiš ob lansiranju {percent} % popusta.',
    spam: 'Če naših sporočil ne vidiš, preveri mapo z vsiljeno pošto ali zavihek Promocije.',
    back: 'Nazaj na domačo stran',
  },
  footer: {
    contact: 'Kontakt',
    privacy: 'Politika zasebnosti',
    cookies: 'Nastavitve piškotkov',
    brandOf: 'DoggyJogi je blagovna znamka podjetja {company}.',
  },
  consent: {
    label: 'Piškotki',
    text: 'Z Meta Pixlom merimo, ali naši oglasi pripeljejo prijave. Naloži se samo, če se strinjaš. Odločitev lahko kadarkoli spremeniš v nogi strani.',
    more: 'Več',
    reject: 'Zavrni',
    accept: 'Sprejmi',
  },
  video: {
    play: 'Predvajaj video {title} (YouTube)',
    note: 'Video se predvaja z YouTuba in se naloži šele, ko pritisneš predvajaj.',
  },
  notFound: {
    title: 'Te strani ni.',
    text: 'Povezava je morda zastarela. Na domači strani najdeš kviz in čakalno listo.',
    back: 'Na domačo stran',
  },
  privacy: {
    title: 'Politika zasebnosti',
    updated: 'Zadnja sprememba: {date}',
    draft: 'Osnutek. Pred objavo ga mora pregledati pravnik.',
    sections: [
      {
        h: 'Upravljavec',
        p: ['Upravljavec osebnih podatkov je {company}, {details}. Kontakt: {email}.'],
      },
      {
        h: 'Katere podatke zbiramo',
        p: [
          'Ob prijavi na čakalno listo: e-naslov (obvezno), tvoje ime (neobvezno) in odgovore iz kviza (ime, pasma, teža in starost psa, način spanja, težave z gibanjem ter priporočena velikost).',
          'Poleg tega: jezik strani, oznake UTM iz povezave, prek katere si prišel na stran, čas prijave, IP-naslov in podatke o brskalniku. IP-naslov uporabimo za zaščito pred zlorabami in kot dokaz privolitve.',
        ],
      },
      {
        h: 'Zakaj jih zbiramo',
        p: [
          'Da te obvestimo o lansiranju in popustu za prve prijavljene, in da ocenimo povpraševanje po posameznih velikostih, preden naročimo zalogo.',
          'Pravna podlaga je tvoja privolitev (člen 6(1)(a) GDPR), ki jo daš s kljukico v obrazcu. Privolitev lahko kadarkoli prekličeš s povezavo za odjavo v vsakem sporočilu ali s sporočilom na {email}.',
        ],
      },
      {
        h: 'Komu podatke posredujemo',
        p: [
          'Omnisend (UAB Omnisend, Litva): hramba kontaktov in pošiljanje e-pošte.',
          'Cloudflare (Cloudflare, Inc.): gostovanje strani in obdelava prijave.',
          'Google (Google Ireland Limited): rezervna hramba prijav v Google Preglednicah, če Omnisend ni dosegljiv.',
          'Meta (Meta Platforms Ireland Limited): ob vsaki prijavi Meti prek Conversions API pošljemo zgoščen (hashiran) e-naslov, IP-naslov, podatke o brskalniku in priporočeno velikost, da izmerimo, kateri oglasi pripeljejo prijave. [PRAVNA PODLAGA ZA CONVERSIONS API]',
          'Podatkov ne prodajamo.',
        ],
      },
      {
        h: 'Piškotki in podobne tehnologije',
        p: [
          'Tvojo odločitev na pasici o piškotkih shranimo v lokalno shrambo brskalnika (localStorage), da te ne sprašujemo znova.',
          'Meta Pixel se naloži šele, ko klikneš "Sprejmi". Takrat Meta nastavi svoje piškotke (npr. _fbp). Če klikneš "Zavrni", se Pixel ne naloži. Odločitev spremeniš s povezavo "Nastavitve piškotkov" v nogi strani.',
          'Za statistiko obiska uporabljamo Cloudflare Web Analytics, ki ne uporablja piškotkov.',
        ],
      },
      {
        h: 'Kako dolgo podatke hranimo',
        p: ['Do preklica privolitve, najdlje pa [ROK HRAMBE] po lansiranju.'],
      },
      {
        h: 'Tvoje pravice',
        p: [
          'Imaš pravico do dostopa, popravka, izbrisa, omejitve obdelave, prenosljivosti in ugovora ter pravico, da privolitev kadarkoli prekličeš. Piši nam na {email}.',
          'Pritožbo lahko vložiš pri Informacijskem pooblaščencu (www.ip-rs.si) ali pri hrvaškem nadzornem organu AZOP (azop.hr).',
        ],
      },
    ] as Section[],
  },
}

export type Dict = typeof sl

const hr: Dict = {
  meta: {
    homeTitle: 'DoggyJogi - ortopedski krevet za veće i starije pse',
    homeDescription:
      'Memory pjena, vodootporna unutarnja navlaka i vanjska navlaka koja se pere na 60 °C. Rezerviraj mjesto na listi čekanja, prvih 100 dobiva 10 % popusta pri lansiranju.',
    privacyTitle: 'Politika privatnosti - DoggyJogi',
    privacyDescription: 'Kako DoggyJogi obrađuje osobne podatke s liste čekanja i koje kolačiće koristi.',
    thanksTitle: 'Hvala na prijavi - DoggyJogi',
    thanksDescription: 'Tvoje mjesto na listi čekanja DoggyJogi je rezervirano.',
    notFoundTitle: 'Stranica ne postoji - DoggyJogi',
    ogEyebrow: 'Lista čekanja',
    ogTitle: 'Krevet na kojem se tvoj pas stvarno naspava.',
  },
  nav: {
    skip: 'Na sadržaj',
    cta: 'Rezerviraj mjesto',
    language: 'Jezik',
    home: 'DoggyJogi, početna stranica',
  },
  hero: {
    eyebrow: 'Ortopedski krevet za veće i starije pse',
    title: 'Krevet na kojem se tvoj pas stvarno naspava.',
    subtitle:
      'Memory pjena koja rasterećuje pritisak na zglobove. Vodootporna unutarnja navlaka, da urin ne dođe do pjene. Vanjska navlaka koju pereš na {temp} °C.',
    cta: 'Rezerviraj svoje mjesto',
    earlyBird: 'Prvih {count} na listi čekanja dobiva {percent} % popusta pri lansiranju.',
    imageAlt: 'Veliki pas spava na krevetu DoggyJogi',
    placeholder: 'Ovdje dolazi hero fotografija: veliki pas na krevetu DoggyJogi',
  },
  problem: {
    title: 'Zašto veći psi loše spavaju',
    items: [
      {
        title: 'Tvrdi pod pritišće laktove i kukove',
        text: 'Veliki pas na podu ili na tankom jastuku nosi svu težinu na nekoliko točaka. Zato se često okreće i teško nalazi udoban položaj.',
      },
      {
        title: 'Kreveti koji se nakon nekoliko mjeseci spljošte',
        text: 'Mekana punjenja pod težinom većeg psa brzo se slegnu. Nakon nekoliko mjeseci pas opet leži gotovo na podu.',
      },
      {
        title: 'Urin i miris koji se upiju u pjenu',
        text: 'Kad tekućina dođe do pjene, miris se više ne može oprati. Tada preostaje samo novi krevet.',
      },
    ],
  },
  solution: {
    title: 'Kako je napravljen krevet DoggyJogi',
    lead: 'Četiri stvari koje zajedno čine krevet za velikog psa.',
    items: [
      {
        title: 'Dva sloja pjene',
        text: 'Gore memory pjena koja se prilagođava tijelu i rasterećuje pritisak. Dolje nosiva visokoelastična pjena koja drži oblik i daje oslonac zglobovima.',
      },
      {
        title: 'Navlaka "zimski kaput"',
        text: 'Unutarnja vodootporna navlaka u potpunosti obavija pjenu, pa urin ne dolazi do nje. Vanjska navlaka od mekanog velura skida se i pere na {temp} °C.',
      },
      {
        title: 'Protuklizno dno',
        text: 'Donja strana vanjske navlake je od izdržljivog protukliznog materijala, da krevet ne klizi po pločicama ili parketu.',
      },
      {
        title: 'Zasebni U-rub',
        text: 'Rub s tri strane za naslon glave, koji kupuješ kao dodatak. Madrac se polaže na dno ruba, pa ne isklizne iz njega.',
      },
    ],
  },
  quiz: {
    eyebrow: 'Kviz',
    title: 'Koja je veličina prava za tvog psa?',
    lead: 'Šest kratkih pitanja. Na kraju dobivaš preporučenu veličinu i rezerviraš svoje mjesto.',
    progress: 'Korak {step} od {total}',
    back: 'Natrag',
    next: 'Dalje',
    skip: 'Preskoči',
    showResult: 'Prikaži rezultat',
    pick: 'Odaberi jednu mogućnost.',
    noScript: 'Za kviz je potreban JavaScript. Na listu čekanja možeš se prijaviti i bez njega, u obrascu ispod.',
    name: { label: 'Kako se zove tvoj pas?', hint: 'Neobavezno. Koristimo ga samo u rezultatu.', placeholder: 'npr. Rex' },
    breed: {
      label: 'Koje je pasmine?',
      hint: 'Počni pisati i odaberi s popisa ili upiši svoju.',
      placeholder: 'npr. labrador retriver',
      list: [
        'Akita',
        'Aljaški malamut',
        'Američki stafordski terijer',
        'Australski ovčar',
        'Beagle',
        'Belgijski ovčar',
        'Bernski planinski pas',
        'Bokser',
        'Border koli',
        'Bulmastif',
        'Cane corso',
        'Dalmatinac',
        'Doberman',
        'Engleski buldog',
        'Engleski koker španijel',
        'Francuski buldog',
        'Irski seter',
        'Kraški ovčar',
        'Labrador retriver',
        'Leonberger',
        'Mađarska vižla',
        'Newfoundland',
        'Njemačka doga',
        'Njemački kratkodlaki ptičar',
        'Njemački ovčar',
        'Rotvajler',
        'Samojed',
        'Sibirski haski',
        'Šarplaninac',
        'Švicarski bijeli ovčar',
        'Tornjak',
        'Weimarski ptičar',
        'Zlatni retriver',
        'Mješanac',
      ],
    },
    weight: { label: 'Koliko je težak?', hint: 'Pomakni klizač. Ako ne znaš točno, procijeni.', unit: 'kg' },
    age: {
      label: 'Koliko je star?',
      options: { puppy: 'Štene', adult: 'Odrasli', senior: 'Stariji (7+ godina)' },
    },
    sleep: {
      label: 'Kako najradije spava?',
      options: { stretched: 'Ispružen', curled: 'Sklupčan', both: 'Oboje' },
    },
    joints: {
      label: 'Ima li problema sa zglobovima ili kretanjem?',
      options: { yes: 'Da', no: 'Ne', unsure: 'Ne znam' },
    },
    result: {
      eyebrow: 'Tvoj rezultat',
      titleNamed: 'Idealan krevet za {name} je veličina {size}',
      title: 'Idealan krevet za tvog psa je veličina {size}',
      facts: '{length} x {width} cm, za pse {weight}.',
      reasonWeight: 'Za {kg} kg to je veličina predviđena za tu težinu.',
      reasonUpsized:
        'Sa {kg} kg blizu je gornje granice manje veličine, a budući da voli spavati ispružen, preporučujemo broj veću, da ima dovoljno prostora.',
      bolster:
        'Budući da je stariji ili ima problema s kretanjem, preporučujemo i zasebni U-rub: daje oslonac za glavu i rub na koji se može nasloniti.',
      smallTitle: 'Krevete za manje pse još pripremamo.',
      smallText:
        'Sa {kg} kg tvoj je pas manji od naše najmanje veličine M (od 15 kg). Ipak se prijavi: kad bude dostupna manja veličina, saznaješ prvi.',
      imageAlt: 'Krevet DoggyJogi veličine {size}',
      placeholder: 'Ovdje dolazi fotografija kreveta veličine {size}',
      formTitle: 'Rezerviraj svoje mjesto na listi čekanja',
      restart: 'Riješi kviz ponovno',
    },
  },
  sizes: {
    title: 'Veličine i cijene',
    lead: 'Tvrdoća pjene prilagođena je veličini, pa veći krevet daje većem psu jednak oslonac.',
    caption: 'Veličine kreveta DoggyJogi',
    colSize: 'Veličina',
    colDims: 'Dimenzije',
    colWeight: 'Težina psa',
    colPrice: 'Cijena',
    from: 'od {price}',
    weightRange: '{min}-{max} kg',
    weightOpen: '{min}+ kg',
    bolsterTitle: 'Zasebni U-rub (dodatak)',
    bolsterText: 'Naslon s tri strane, za sve tri veličine.',
    note: 'Konačne cijene objavljujemo prije lansiranja. Prvih {count} na listi čekanja dobiva {percent} % popusta.',
  },
  how: {
    title: 'Kako funkcionira',
    steps: [
      { title: 'Stiže vakumiran i smotan', text: 'Krevet stiže stisnut u kompaktnom paketu iz skladišta u EU.' },
      { title: 'Odmotaš ga', text: 'Otvoriš paket, skineš foliju i položiš krevet na pod.' },
      { title: 'Nakon {hours} sati je spreman', text: 'Pjena se u tom vremenu proširi do konačnog oblika.' },
    ],
  },
  faq: {
    title: 'Česta pitanja',
    items: [
      {
        q: 'Kako se krevet pere?',
        a: 'Vanjsku navlaku skineš i opereš u perilici na {temp} °C. Unutarnja vodootporna navlaka ostaje na pjeni i štiti je od tekućine.',
      },
      {
        q: 'Kako odabrati pravu veličinu?',
        a: 'Najlakše kvizom na ovoj stranici. Smjernica: do 25 kg veličina M, od 25 do 40 kg veličina L, iznad 40 kg veličina XL. Ako pas voli spavati ispružen i blizu je gornje granice, odaberi broj veću.',
      },
      {
        q: 'Kada će DoggyJogi biti dostupan?',
        a: 'Lansiranje planiramo za {launch}. Tko je na listi čekanja, saznaje prvi, a prvih {count} dobiva {percent} % popusta.',
      },
      {
        q: 'Kako ide dostava?',
        a: 'Krevet stiže vakumiran i smotan iz skladišta u EU. Cijene i rokove dostave objavljujemo pri lansiranju.',
      },
      {
        q: 'Mogu li kasnije zamijeniti veličinu?',
        a: 'Prijava na listu čekanja nije narudžba i ne obvezuje te na kupnju, pa pri narudžbi možeš odabrati bilo koju veličinu. Uvjete zamjene nakon kupnje objavljujemo pri lansiranju.',
      },
    ],
  },
  final: {
    title: 'Rezerviraj svoje mjesto',
    text: 'Prijava je besplatna i ne obvezuje te na kupnju. Pri lansiranju ti pišemo, a prvih {count} dobiva {percent} % popusta.',
  },
  form: {
    email: 'E-mail adresa',
    emailPlaceholder: 'ime@primjer.hr',
    name: 'Tvoje ime',
    optional: '(neobavezno)',
    consent: 'Slažem se s primanjem e-pošte o lansiranju i popustu.',
    privacyLink: 'Politika privatnosti',
    submit: 'Rezerviraj svoje mjesto',
    sending: 'Šaljem ...',
    honeypot: 'Ostavi ovo polje prazno',
    errors: {
      email: 'Upiši ispravnu e-mail adresu.',
      consent: 'Za prijavu potvrdi da želiš primati e-poštu.',
      server: 'Prijava nije uspjela. Pokušaj ponovno za nekoliko trenutaka.',
      rate: 'Previše pokušaja. Pokušaj ponovno za nekoliko minuta.',
    },
  },
  thanks: {
    title: 'Hvala, tvoje mjesto je rezervirano.',
    text: 'Kad DoggyJogi bude dostupan ({launch}), pišemo ti na tvoju e-mail adresu.',
    discount: 'Ako si među prvih {count}, pri lansiranju dobivaš {percent} % popusta.',
    spam: 'Ako ne vidiš naše poruke, provjeri mapu neželjene pošte ili karticu Promocije.',
    back: 'Natrag na početnu stranicu',
  },
  footer: {
    contact: 'Kontakt',
    privacy: 'Politika privatnosti',
    cookies: 'Postavke kolačića',
    brandOf: 'DoggyJogi je robna marka tvrtke {company}.',
  },
  consent: {
    label: 'Kolačići',
    text: 'Meta Pixelom mjerimo dovode li naši oglasi prijave. Učitava se samo ako se slažeš. Odluku možeš bilo kada promijeniti u podnožju stranice.',
    more: 'Više',
    reject: 'Odbij',
    accept: 'Prihvati',
  },
  video: {
    play: 'Pokreni video {title} (YouTube)',
    note: 'Video se reproducira s YouTubea i učitava se tek kad pritisneš reprodukciju.',
  },
  notFound: {
    title: 'Ova stranica ne postoji.',
    text: 'Poveznica je možda zastarjela. Na početnoj stranici su kviz i lista čekanja.',
    back: 'Na početnu stranicu',
  },
  privacy: {
    title: 'Politika privatnosti',
    updated: 'Zadnja izmjena: {date}',
    draft: 'Nacrt. Prije objave mora ga pregledati pravnik.',
    sections: [
      {
        h: 'Voditelj obrade',
        p: ['Voditelj obrade osobnih podataka je {company}, {details}. Kontakt: {email}.'],
      },
      {
        h: 'Koje podatke prikupljamo',
        p: [
          'Pri prijavi na listu čekanja: e-mail adresu (obavezno), tvoje ime (neobavezno) i odgovore iz kviza (ime, pasmina, težina i dob psa, način spavanja, problemi s kretanjem te preporučena veličina).',
          'Osim toga: jezik stranice, UTM oznake iz poveznice preko koje si došao na stranicu, vrijeme prijave, IP adresu i podatke o pregledniku. IP adresu koristimo za zaštitu od zlouporabe i kao dokaz privole.',
        ],
      },
      {
        h: 'Zašto ih prikupljamo',
        p: [
          'Da te obavijestimo o lansiranju i popustu za prve prijavljene te da procijenimo potražnju za pojedinim veličinama prije narudžbe zaliha.',
          'Pravna osnova je tvoja privola (članak 6. stavak 1. točka (a) GDPR-a), koju daješ kvačicom u obrascu. Privolu možeš bilo kada povući poveznicom za odjavu u svakoj poruci ili porukom na {email}.',
        ],
      },
      {
        h: 'Kome prosljeđujemo podatke',
        p: [
          'Omnisend (UAB Omnisend, Litva): pohrana kontakata i slanje e-pošte.',
          'Cloudflare (Cloudflare, Inc.): hosting stranice i obrada prijave.',
          'Google (Google Ireland Limited): pričuvna pohrana prijava u Google tablicama ako Omnisend nije dostupan.',
          'Meta (Meta Platforms Ireland Limited): pri svakoj prijavi Meti putem Conversions API-ja šaljemo sažetu (hashiranu) e-mail adresu, IP adresu, podatke o pregledniku i preporučenu veličinu, kako bismo izmjerili koji oglasi dovode prijave. [PRAVNA PODLAGA ZA CONVERSIONS API]',
          'Podatke ne prodajemo.',
        ],
      },
      {
        h: 'Kolačići i slične tehnologije',
        p: [
          'Tvoju odluku na traci o kolačićima spremamo u lokalnu pohranu preglednika (localStorage), da te ne pitamo ponovno.',
          'Meta Pixel učitava se tek kad klikneš "Prihvati". Tada Meta postavlja svoje kolačiće (npr. _fbp). Ako klikneš "Odbij", Pixel se ne učitava. Odluku mijenjaš poveznicom "Postavke kolačića" u podnožju stranice.',
          'Za statistiku posjeta koristimo Cloudflare Web Analytics, koji ne koristi kolačiće.',
        ],
      },
      {
        h: 'Koliko dugo čuvamo podatke',
        p: ['Do povlačenja privole, a najdulje [ROK HRAMBE] nakon lansiranja.'],
      },
      {
        h: 'Tvoja prava',
        p: [
          'Imaš pravo na pristup, ispravak, brisanje, ograničenje obrade, prenosivost i prigovor te pravo da privolu bilo kada povučeš. Piši nam na {email}.',
          'Pritužbu možeš podnijeti Agenciji za zaštitu osobnih podataka (azop.hr) ili slovenskom Informacijskom povjereniku (www.ip-rs.si).',
        ],
      },
    ] as Section[],
  },
}

export const dict: Record<Lang, Dict> = { sl, hr }

/** Replaces {key} with values: fill('Korak {step}', { step: 2 }) -> 'Korak 2'. */
export const fill = (text: string, vars: Record<string, string | number> = {}) =>
  text.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m))
