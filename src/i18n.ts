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
    homeTitle: 'DoggyJogi - ortopedska postelja za pse do 40 kg, v treh velikostih',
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
    languageFooter: 'Jezik (noga)',
    home: 'DoggyJogi, domača stran',
  },
  hero: {
    eyebrow: 'Ortopedska postelja za pse do 40 kg, v treh velikostih',
    title: 'Postelja, na kateri se tvoj pes res naspi.',
    subtitle:
      'Memory pena, ki se prilagodi telesu. Vodoodporna notranja prevleka, da urin ne pride do pene. Zunanja prevleka, ki jo opereš na {temp} °C.',
    cta: 'Rezerviraj svoje mesto',
    earlyBird: 'Prvih {count} na čakalni listi dobi {percent} % popusta ob lansiranju.',
    imageAlt: 'Pes spi na postelji DoggyJogi',
    placeholder: 'Tu pride hero fotografija: pes na postelji DoggyJogi',
    animationAlt: 'Video: pes pride do postelje DoggyJogi, stopi nanjo in se uleže.',
    play: 'Predvajaj animacijo',
    pause: 'Ustavi animacijo',
    replay: 'Ponovi animacijo',
  },
  problem: {
    title: 'Zakaj psi na tleh slabo spijo',
    items: [
      {
        title: 'Trda tla pritiskajo na komolce in kolke',
        text: 'Pes na tleh ali na tanki blazini nosi vso težo na nekaj točkah. Zato se pogosto obrača in težko najde udoben položaj.',
      },
      {
        title: 'Postelje, ki se po nekaj mesecih sploščijo',
        text: 'Mehka polnila se pod težo psa hitro sesedejo. Po nekaj mesecih pes spet leži skoraj na tleh.',
      },
      {
        title: 'Urin in vonj, ki se vpijeta v peno',
        text: 'Ko tekočina pride do pene, vonja ne opereš več. Takrat ostane samo še nova postelja.',
      },
    ],
  },
  /** Sections from the competitor review. Promise-related copy is shown only when the promise is on (src/promises.ts). */
  upgrade: {
    trustLabel: 'Na kratko',
    trust: {
      trial: '{n} noči za preizkus',
      warranty: '{n} let garancije proti posedanju pene',
      shipping: 'Brezplačna dostava',
      klarna: 'Obroki s Klarno',
      wash: 'Prevleka se pere na {n} °C',
      sizes: '3 velikosti, 2 modela',
      early: 'Prvih {count} dobi {percent} % popusta',
    },
    heroChecks: ['16 cm pene v dveh plasteh (XL)', 'Vodoodporna notranja prevleka iz TPU', 'Snemljiva zunanja prevleka, skrite zadrge'],
    rating: '{rating} od 5, {count} mnenj',
    inside: {
      title: 'Kaj je v notranjosti',
      lead: 'Številke za velikost XL.',
      layers: [
        { name: 'Memory pena', spec: '5 cm, 50 kg/m³', text: 'Zgornja plast se prilagodi telesu.' },
        { name: 'Visokoelastična (HR) pena', spec: '11 cm, 40-45 kg/m³', text: 'Nosilna plast drži obliko.' },
        { name: 'Notranja prevleka', spec: 'TPU, vodoodporna', text: 'Obda vso peno, tekočina ne pride do nje.' },
        { name: 'Zunanja prevleka', spec: 'snemljiva, {temp} °C', text: 'Skrite zadrge, pere se v pralnem stroju.' },
        { name: 'Dno', spec: 'nedrseče', text: 'Ne drsi po ploščicah in parketu.' },
        { name: 'Rob (model Z robom)', spec: 'HR jedro + vata', text: 'V obliki U, spredaj spuščen za lažji vstop.' },
      ],
    },
    warranty: {
      title: '{n} let garancije proti posedanju',
      text: 'Pena z gostoto 40-45 kg/m³ je narejena, da drži obliko. Če se v {n} letih vseeno poseda, jo zamenjamo. Natančne pogoje objavimo ob lansiranju.',
    },
    wash: {
      title: 'Pralno na {temp} °C',
      text: 'Prevleke pasjih postelj se pogosto perejo na 30 ali 40 °C. Prevleko DoggyJogi opereš na {temp} °C, enako kot posteljnino in brisače.',
      others: 'Pogosto pri pasjih posteljah',
      ours: 'DoggyJogi',
      othersValue: '30-40 °C',
    },
    breeds: {
      col: 'Primeri pasem',
      M: 'jazbečar, bigl, francoski buldog',
      L: 'koker španjel, border koli, avstralski ovčar',
      XL: 'labradorec, zlati prinašalec, nemški ovčar, boksar',
    },
    gallery: {
      title: 'Galerija',
      note: 'Predogled: okvirji kažejo, katere slike še potrebujemo. Na javni strani so skriti, dokler slik ni.',
      items: [
        'Postelja Z robom v dnevni sobi, cela, od spredaj',
        'Postelja Ravna v dnevni sobi',
        'Velik pes leži na postelji, stegnjen',
        'Pes leži zvit, glava na robu',
        'Pes stopi čez spuščen sprednji rob',
        'Odpiranje skrite zadrge',
        'Notranja vodoodporna prevleka (TPU) brez zunanje prevleke',
        'Prerez pene: memory in HR plast',
        'Nedrseče dno od spodaj',
        'Zunanja prevleka v pralnem stroju',
        'Bližnji posnetek tkanine',
        'Vse tri velikosti ena ob drugi',
        'Paket: vakumirana in zvita postelja',
        'Video: pes pride in se uleže (6-10 s)',
      ],
    },
    badges: { title: 'Oznake', oekoTex: 'OEKO-TEX', madeInEurope: 'Narejeno v Evropi', media: 'Omenjeno v medijih' },
    story: {
      title: 'Kos pohištva, ne pasja oprema',
      text: 'DoggyJogi smo zasnovali kot kavč za psa: z robom v obliki U, spredaj spuščenim za lažji vstop, in prevleko v toplih tonih. Postelja stoji tam, kjer je družina, in je ni treba skrivati.',
      imageAlt: 'Postelja DoggyJogi v dnevni sobi',
      placeholder: 'Tu pride fotografija: postelja DoggyJogi v dnevni sobi',
    },
    reviews: { title: 'Mnenja lastnikov' },
    sticky: { cta: 'Rezerviraj mesto', text: 'Prvih {count} dobi {percent} % popusta' },
    spareCover: 'Zanima me tudi rezervna zunanja prevleka ({percent} % popusta ob nakupu postelje).',
    faq: {
      warrantyQ: 'Kaj pokriva garancija?',
      warrantyA: '{n} let garancije proti posedanju pene. Natančne pogoje objavimo ob lansiranju.',
      returnQ: 'Ali lahko posteljo vrnem?',
      returnA: 'Pri spletnem nakupu imaš pravico do odstopa od pogodbe v 14 dneh. Pogoje vračila objavimo ob lansiranju.',
      returnTrialA: 'Da. Posteljo lahko preizkušaš {n} noči. Če ti ne ustreza, jo vrneš ali zamenjaš velikost. Pogoje objavimo ob lansiranju.',
      shippingA: 'Postelja pride vakumirana in zvita. Dostava je brezplačna. Roke dostave objavimo ob lansiranju.',
    },
  },
  /** Large faint decorative words behind sections (BigWord). */
  bigWords: { solution: 'Opora', sizes: 'Prostor', final: 'Mir' },
  solution: {
    title: 'Kako je narejena postelja DoggyJogi',
    lead: 'Štiri stvari, ki skupaj dajo posteljo, ki drži obliko.',
    imageAlt: 'Postelja DoggyJogi z robom, razstavljena na plasti: protizdrsno dno, rob, nosilna pena, memory pena, vodoodporna notranja prevleka in zunanja prevleka.',
    items: [
      {
        title: 'Dve plasti pene',
        text: 'Zgoraj 5 cm memory pene, ki se prilagodi telesu. Spodaj 11 cm nosilne visokoelastične pene, ki drži obliko (mere za XL).',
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
        title: 'Dva modela, ista vzmetnica',
        text: 'Ravna je brez roba, da pes lahko leže z vseh strani in se stegne. Z robom ima rob vgrajen v snemljivo prevleko, da se pes lahko nasloni ali položi glavo nanj.',
      },
    ],
  },
  models: {
    flat: { name: 'Ravna', text: 'Brez roba. Pes lahko leže z vseh strani in se stegne čez vso površino.' },
    bolster: {
      name: 'Z robom',
      text: 'Rob je vgrajen v snemljivo prevleko. Za pse, ki spijo zviti, se radi naslonijo, in za starejše pse.',
    },
  },
  quiz: {
    eyebrow: 'Kviz',
    title: 'Katera postelja je prava za tvojega psa?',
    lead: 'Devet kratkih vprašanj. Na koncu dobiš priporočeno velikost in model ter rezerviraš svoje mesto.',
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
      previewAlt: 'Ilustracija: {breed} leži na postelji DoggyJogi, model {model}',
      previewAltEmpty: 'Ilustracija: postelja DoggyJogi, model {model}',
      previewNote: 'Ilustracija. Pes in postelja nista v merilu.',
      list: [
        'Ameriški stafordširski terier',
        'Angleški buldog',
        'Angleški koker španjel',
        'Avstralski ovčar',
        'Belgijski ovčar',
        'Bigl',
        'Boksar',
        'Border koli',
        'Dalmatinec',
        'Doberman',
        'Francoski buldog',
        'Irski seter',
        'Jack Russell terier',
        'Jazbečar',
        'Kraški ovčar',
        'Labradorec',
        'Madžarska vižla',
        'Maltežan',
        'Miniaturni šnavcer',
        'Mops',
        'Nemški kratkodlaki ptičar',
        'Nemški ovčar',
        'Pudelj',
        'Samojed',
        'Sibirski haski',
        'Šiba inu',
        'Šitcu',
        'Švicarski beli ovčar',
        'Vajmarski ptičar',
        'Welsh corgi',
        'Zlati prinašalec',
        'Mešanec',
      ],
    },
    weight: { label: 'Koliko tehta?', hint: 'Premakni drsnik. Če ne veš natančno, oceni.', unit: 'kg' },
    length: {
      label: 'Kako dolg je od nosu do začetka repa?',
      hint: 'Izmeri, ko pes stoji. Če ne veš, označi Ne vem.',
      unit: 'cm',
      unknown: 'Ne vem',
    },
    age: {
      label: 'Koliko je star?',
      options: { puppy: 'Mladiček', adult: 'Odrasel', senior: 'Starejši (7+ let)' },
    },
    sleep: {
      label: 'Kako najraje spi?',
      options: {
        stretched: 'Stegnjen',
        curled: 'Zvit v klobčič',
        leans: 'Rad se nasloni ali položi glavo na rob',
        both: 'Različno',
      },
    },
    joints: {
      label: 'Ima težave s sklepi ali gibanjem?',
      options: { yes: 'Da', no: 'Ne', unsure: 'Ne vem' },
    },
    urine: {
      label: 'Ali psu kdaj uhaja urin?',
      options: { yes: 'Da', sometimes: 'Včasih', no: 'Ne' },
    },
    budget: {
      label: 'Koliko bi bil pripravljen odšteti za posteljo?',
      options: { to100: 'do 100 €', '100-150': '100-150 €', '150-200': '150-200 €', '200plus': '200+ €' },
    },
    result: {
      eyebrow: 'Tvoj rezultat',
      titleNamed: '{name}: priporočamo model {model}, velikost {size}',
      title: 'Za tvojega psa priporočamo model {model}, velikost {size}',
      facts: '{length} x {width} cm, za pse {weight}.',
      reasonWeight: 'Pri {kg} kg je to velikost, ki jo predvidevamo za to težo.',
      reasonOver: 'Pri {kg} kg priporočamo XL, našo največjo velikost. Predvidena je za pse do 40 kg.',
      reasonLength: 'Pri dolžini {cm} cm in načinu spanja potrebuje okoli {need} cm ležalne površine, zato priporočamo {size}.',
      exchange: 'Velikost lahko brezplačno zamenjaš v {n} nočeh.',
      reasonUpsized:
        'Pri {kg} kg je blizu zgornje meje manjše velikosti, in ker rad spi stegnjen, priporočamo eno številko večjo, da ima dovolj prostora.',
      reasonBolster: 'Model Z robom je za pse, ki spijo zviti, se radi naslonijo ali so starejši: rob jim da oporo za glavo in hrbet.',
      reasonFlat: 'Model Ravna je za pse, ki se radi stegnejo: brez roba imajo vso površino za ležanje.',
      smallTitle: 'Za manjše pse postelje še pripravljamo.',
      smallText:
        'Pri {kg} kg je tvoj pes manjši od naše najmanjše velikosti M. Prijavi se vseeno: ko bo na voljo manjša velikost, izveš prvi.',
      imageAlt: 'Postelja DoggyJogi velikosti {size}',
      placeholder: 'Tu pride fotografija postelje velikosti {size}',
      formTitle: 'Rezerviraj svoje mesto na čakalni listi',
      restart: 'Reši kviz znova',
    },
  },
  sizes: {
    title: 'Velikosti in modela',
    lead: 'Trdota pene je prilagojena velikosti, zato večja postelja daje večjemu psu enako oporo. Vsaka velikost je na voljo v obeh modelih.',
    caption: 'Velikosti postelje DoggyJogi',
    colSize: 'Velikost',
    colDims: 'Ležalna površina',
    colWeight: 'Teža psa',
    weightRange: '{min}-{max} kg',
    weightOpen: '{min}+ kg',
    weightUpTo: 'do {max} kg',
    dimsNote: 'Mere pomenijo ležalno površino. Model Z robom je zunaj 20 cm daljši in 10 cm širši.',
    pick: 'Izberi velikost',
    visualCaption: '{size}: ležalna površina {dims}, za pse {weight}',
    visualNote: 'Pogled od spredaj, model Z robom, v merilu.',
    price: 'Cena bo objavljena ob lansiranju. Prijavljeni na čakalno listo jo izvedo prvi.',
    note: 'Prvih {count} na čakalni listi dobi {percent} % popusta.',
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
        a: 'Zunanjo prevleko snameš in opereš v pralnem stroju na {temp} °C. Notranja vodoodporna prevleka ostane na peni in jo varuje pred tekočino. Pri obeh modelih je zunanja prevleka snemljiva, pri modelu Z robom skupaj z robom.',
      },
      {
        q: 'Kako izberem pravo velikost?',
        a: 'Najlažje s kvizom na tej strani. Vodilo: do 12 kg velikost M, od 12 do 25 kg velikost L, od 25 do 40 kg velikost XL. Za pse nad 40 kg je XL naša največja velikost. Če pes rad spi stegnjen in je blizu zgornje meje, izberi eno večjo.',
      },
      {
        q: 'Kakšna je razlika med modeloma Ravna in Z robom?',
        a: 'Oba imata isto vzmetnico iz dveh plasti pene. Ravna je brez roba, primerna za pse, ki spijo stegnjeni. Z robom ima rob vgrajen v snemljivo prevleko, primerna za pse, ki spijo zviti, se radi naslonijo, in za starejše pse.',
      },
      {
        q: 'Koliko bo stala postelja?',
        a: 'Cena bo objavljena ob lansiranju. Prijavljeni na čakalno listo jo izvedo prvi, prvih {count} pa dobi {percent} % popusta.',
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
        a: 'Prijava na čakalno listo ni naročilo in te ne zavezuje k nakupu, zato lahko ob naročilu izbereš katerokoli velikost in model. Pogoje menjave po nakupu objavimo ob lansiranju.',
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
      invalid: 'Prijava ni uspela. Vpiši veljaven e-naslov, označi soglasje in poskusi znova.',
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
    brandOf: 'DoggyJogi je blagovna znamka podjetja {company}',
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
          'Ob prijavi na čakalno listo: e-naslov (obvezno), tvoje ime (neobvezno) in odgovore iz kviza (ime, pasma, teža in starost psa, način spanja, težave z gibanjem, uhajanje urina, okvirni znesek, ki bi ga namenil za posteljo, ter priporočena velikost in model).',
          'Poleg tega: jezik strani, oznake UTM iz povezave, prek katere si prišel na stran, čas prijave, IP-naslov in podatke o brskalniku. IP-naslov uporabimo za zaščito pred zlorabami in kot dokaz privolitve.',
        ],
      },
      {
        h: 'Zakaj jih zbiramo',
        p: [
          'Da te obvestimo o lansiranju in popustu za prve prijavljene, in da ocenimo povpraševanje po posameznih velikostih in modelih, preden naročimo zalogo.',
          'Pravna podlaga je tvoja privolitev (člen 6(1)(a) GDPR), ki jo daš s kljukico v obrazcu. Privolitev lahko kadarkoli prekličeš s povezavo za odjavo v vsakem sporočilu ali s sporočilom na {email}.',
        ],
      },
      {
        h: 'Komu podatke posredujemo',
        p: [
          'Omnisend (UAB Omnisend, Litva): hramba kontaktov in pošiljanje e-pošte.',
          'Cloudflare (Cloudflare, Inc.): gostovanje strani in obdelava prijave.',
          'Google (Google Ireland Limited): rezervna hramba prijav v Google Preglednicah, če Omnisend ni dosegljiv.',
          'Meta (Meta Platforms Ireland Limited): ob prijavi Meti prek Conversions API pošljemo zgoščen (hashiran) e-naslov, IP-naslov, podatke o brskalniku ter priporočeno velikost in model, da izmerimo, kateri oglasi pripeljejo prijave. Pravna podlaga je tvoja privolitev (člen 6(1)(a) GDPR), ki jo daš s klikom na "Sprejmi" na pasici o piškotkih. Če piškotke zavrneš, Meti ničesar ne pošljemo.',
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
        p: ['Do preklica privolitve, najdlje pa 12 mesecev po lansiranju. Če do lansiranja ne pride, podatke izbrišemo najkasneje 24 mesecev po prijavi.'],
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
    homeTitle: 'DoggyJogi - ortopedski krevet za pse do 40 kg, u tri veličine',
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
    languageFooter: 'Jezik (podnožje)',
    home: 'DoggyJogi, početna stranica',
  },
  hero: {
    eyebrow: 'Ortopedski krevet za pse do 40 kg, u tri veličine',
    title: 'Krevet na kojem se tvoj pas stvarno naspava.',
    subtitle:
      'Memory pjena koja se prilagođava tijelu. Vodootporna unutarnja navlaka, da urin ne dođe do pjene. Vanjska navlaka koju pereš na {temp} °C.',
    cta: 'Rezerviraj svoje mjesto',
    earlyBird: 'Prvih {count} na listi čekanja dobiva {percent} % popusta pri lansiranju.',
    imageAlt: 'Pas spava na krevetu DoggyJogi',
    placeholder: 'Ovdje dolazi hero fotografija: pas na krevetu DoggyJogi',
    animationAlt: 'Video: pas dolazi do kreveta DoggyJogi, staje na njega i liježe.',
    play: 'Pokreni animaciju',
    pause: 'Zaustavi animaciju',
    replay: 'Ponovi animaciju',
  },
  problem: {
    title: 'Zašto psi na podu loše spavaju',
    items: [
      {
        title: 'Tvrdi pod pritišće laktove i kukove',
        text: 'Pas na podu ili na tankom jastuku nosi svu težinu na nekoliko točaka. Zato se često okreće i teško nalazi udoban položaj.',
      },
      {
        title: 'Kreveti koji se nakon nekoliko mjeseci spljošte',
        text: 'Mekana punjenja pod težinom psa brzo se slegnu. Nakon nekoliko mjeseci pas opet leži gotovo na podu.',
      },
      {
        title: 'Urin i miris koji se upiju u pjenu',
        text: 'Kad tekućina dođe do pjene, miris se više ne može oprati. Tada preostaje samo novi krevet.',
      },
    ],
  },
  upgrade: {
    trustLabel: 'Ukratko',
    trust: {
      trial: '{n} noći za isprobavanje',
      warranty: '{n} godina jamstva protiv slijeganja pjene',
      shipping: 'Besplatna dostava',
      klarna: 'Obroci uz Klarnu',
      wash: 'Navlaka se pere na {n} °C',
      sizes: '3 veličine, 2 modela',
      early: 'Prvih {count} dobiva {percent} % popusta',
    },
    heroChecks: ['16 cm pjene u dva sloja (XL)', 'Vodootporna unutarnja navlaka od TPU-a', 'Skidiva vanjska navlaka, skriveni patentni zatvarači'],
    rating: '{rating} od 5, {count} recenzija',
    inside: {
      title: 'Što je unutra',
      lead: 'Brojke za veličinu XL.',
      layers: [
        { name: 'Memory pjena', spec: '5 cm, 50 kg/m³', text: 'Gornji sloj prilagođava se tijelu.' },
        { name: 'Visokoelastična (HR) pjena', spec: '11 cm, 40-45 kg/m³', text: 'Nosivi sloj drži oblik.' },
        { name: 'Unutarnja navlaka', spec: 'TPU, vodootporna', text: 'Obavija svu pjenu, tekućina ne dolazi do nje.' },
        { name: 'Vanjska navlaka', spec: 'skidiva, {temp} °C', text: 'Skriveni patentni zatvarači, pere se u perilici.' },
        { name: 'Dno', spec: 'protuklizno', text: 'Ne klizi po pločicama i parketu.' },
        { name: 'Rub (model S rubom)', spec: 'HR jezgra + vata', text: 'U obliku slova U, sprijeda spušten za lakši ulazak.' },
      ],
    },
    warranty: {
      title: '{n} godina jamstva protiv slijeganja',
      text: 'Pjena gustoće 40-45 kg/m³ napravljena je da drži oblik. Ako se u {n} godina ipak slegne, zamijenit ćemo je. Točne uvjete objavit ćemo pri lansiranju.',
    },
    wash: {
      title: 'Pere se na {temp} °C',
      text: 'Navlake pasjih kreveta često se peru na 30 ili 40 °C. Navlaku DoggyJogi pereš na {temp} °C, kao posteljinu i ručnike.',
      others: 'Često kod pasjih kreveta',
      ours: 'DoggyJogi',
      othersValue: '30-40 °C',
    },
    breeds: {
      col: 'Primjeri pasmina',
      M: 'jazavčar, beagle, francuski buldog',
      L: 'koker španijel, border koli, australski ovčar',
      XL: 'labrador, zlatni retriver, njemački ovčar, bokser',
    },
    gallery: {
      title: 'Galerija',
      note: 'Pregled: okviri pokazuju koje slike još trebamo. Na javnoj stranici skriveni su dok slika nema.',
      items: [
        'Krevet S rubom u dnevnom boravku, cijeli, sprijeda',
        'Krevet Ravni u dnevnom boravku',
        'Veliki pas leži na krevetu, ispružen',
        'Pas leži sklupčan, glava na rubu',
        'Pas prelazi preko spuštenog prednjeg ruba',
        'Otvaranje skrivenog patentnog zatvarača',
        'Unutarnja vodootporna navlaka (TPU) bez vanjske navlake',
        'Presjek pjene: memory i HR sloj',
        'Protuklizno dno odozdo',
        'Vanjska navlaka u perilici',
        'Krupni plan tkanine',
        'Sve tri veličine jedna uz drugu',
        'Paket: vakuumiran i smotan krevet',
        'Video: pas dolazi i liježe (6-10 s)',
      ],
    },
    badges: { title: 'Oznake', oekoTex: 'OEKO-TEX', madeInEurope: 'Proizvedeno u Europi', media: 'Spominju nas mediji' },
    story: {
      title: 'Komad namještaja, ne pasja oprema',
      text: 'DoggyJogi smo zamislili kao kauč za psa: s rubom u obliku slova U, sprijeda spuštenim za lakši ulazak, i navlakom u toplim tonovima. Krevet stoji ondje gdje je obitelj i ne treba ga skrivati.',
      imageAlt: 'Krevet DoggyJogi u dnevnom boravku',
      placeholder: 'Ovdje dolazi fotografija: krevet DoggyJogi u dnevnom boravku',
    },
    reviews: { title: 'Recenzije vlasnika' },
    sticky: { cta: 'Rezerviraj mjesto', text: 'Prvih {count} dobiva {percent} % popusta' },
    spareCover: 'Zanima me i rezervna vanjska navlaka ({percent} % popusta uz kupnju kreveta).',
    faq: {
      warrantyQ: 'Što pokriva jamstvo?',
      warrantyA: '{n} godina jamstva protiv slijeganja pjene. Točne uvjete objavit ćemo pri lansiranju.',
      returnQ: 'Mogu li vratiti krevet?',
      returnA: 'Pri online kupnji imaš pravo na jednostrani raskid ugovora u 14 dana. Uvjete povrata objavit ćemo pri lansiranju.',
      returnTrialA: 'Da. Krevet možeš isprobavati {n} noći. Ako ti ne odgovara, vratiš ga ili zamijeniš veličinu. Uvjete objavit ćemo pri lansiranju.',
      shippingA: 'Krevet stiže vakuumiran i smotan. Dostava je besplatna. Rokove dostave objavit ćemo pri lansiranju.',
    },
  },
  bigWords: { solution: 'Oslonac', sizes: 'Prostor', final: 'Mir' },
  solution: {
    title: 'Kako je napravljen krevet DoggyJogi',
    lead: 'Četiri stvari koje zajedno čine krevet koji drži oblik.',
    imageAlt: 'Krevet DoggyJogi s rubom, rastavljen na slojeve: protuklizno dno, rub, nosiva pjena, memory pjena, vodootporna unutarnja navlaka i vanjska navlaka.',
    items: [
      {
        title: 'Dva sloja pjene',
        text: 'Gore 5 cm memory pjene koja se prilagođava tijelu. Dolje 11 cm nosive visokoelastične pjene koja drži oblik (mjere za XL).',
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
        title: 'Dva modela, isti madrac',
        text: 'Ravni je bez ruba, da pas može leći sa svih strana i ispružiti se. S rubom ima rub ugrađen u skidivu navlaku, da se pas može nasloniti ili položiti glavu na njega.',
      },
    ],
  },
  models: {
    flat: { name: 'Ravni', text: 'Bez ruba. Pas može leći sa svih strana i ispružiti se preko cijele površine.' },
    bolster: {
      name: 'S rubom',
      text: 'Rub je ugrađen u skidivu navlaku. Za pse koji spavaju sklupčani, vole se nasloniti, i za starije pse.',
    },
  },
  quiz: {
    eyebrow: 'Kviz',
    title: 'Koji je krevet pravi za tvog psa?',
    lead: 'Devet kratkih pitanja. Na kraju dobivaš preporučenu veličinu i model te rezerviraš svoje mjesto.',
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
      previewAlt: 'Ilustracija: {breed} leži na krevetu DoggyJogi, model {model}',
      previewAltEmpty: 'Ilustracija: krevet DoggyJogi, model {model}',
      previewNote: 'Ilustracija. Pas i krevet nisu u mjerilu.',
      list: [
        'Američki stafordski terijer',
        'Australski ovčar',
        'Beagle',
        'Belgijski ovčar',
        'Bokser',
        'Border koli',
        'Dalmatinac',
        'Doberman',
        'Engleski buldog',
        'Engleski koker španijel',
        'Francuski buldog',
        'Irski seter',
        'Jack Russell terijer',
        'Jazavčar',
        'Kraški ovčar',
        'Labrador retriver',
        'Mađarska vižla',
        'Maltezer',
        'Minijaturni šnaucer',
        'Mops',
        'Njemački kratkodlaki ptičar',
        'Njemački ovčar',
        'Pudla',
        'Samojed',
        'Shiba inu',
        'Shih tzu',
        'Sibirski haski',
        'Švicarski bijeli ovčar',
        'Velški corgi',
        'Weimarski ptičar',
        'Zlatni retriver',
        'Mješanac',
      ],
    },
    weight: { label: 'Koliko je težak?', hint: 'Pomakni klizač. Ako ne znaš točno, procijeni.', unit: 'kg' },
    length: {
      label: 'Koliko je dug od nosa do početka repa?',
      hint: 'Izmjeri dok pas stoji. Ako ne znaš, označi Ne znam.',
      unit: 'cm',
      unknown: 'Ne znam',
    },
    age: {
      label: 'Koliko je star?',
      options: { puppy: 'Štene', adult: 'Odrasli', senior: 'Stariji (7+ godina)' },
    },
    sleep: {
      label: 'Kako najradije spava?',
      options: {
        stretched: 'Ispružen',
        curled: 'Sklupčan',
        leans: 'Voli se nasloniti ili položiti glavu na rub',
        both: 'Različito',
      },
    },
    joints: {
      label: 'Ima li problema sa zglobovima ili kretanjem?',
      options: { yes: 'Da', no: 'Ne', unsure: 'Ne znam' },
    },
    urine: {
      label: 'Curi li psu ponekad urin?',
      options: { yes: 'Da', sometimes: 'Ponekad', no: 'Ne' },
    },
    budget: {
      label: 'Koliko bi bio spreman izdvojiti za krevet?',
      options: { to100: 'do 100 €', '100-150': '100-150 €', '150-200': '150-200 €', '200plus': '200+ €' },
    },
    result: {
      eyebrow: 'Tvoj rezultat',
      titleNamed: '{name}: preporučujemo model {model}, veličina {size}',
      title: 'Za tvog psa preporučujemo model {model}, veličina {size}',
      facts: '{length} x {width} cm, za pse {weight}.',
      reasonWeight: 'Za {kg} kg to je veličina predviđena za tu težinu.',
      reasonOver: 'Za {kg} kg preporučujemo XL, našu najveću veličinu. Predviđena je za pse do 40 kg.',
      reasonLength: 'Uz duljinu od {cm} cm i način spavanja treba oko {need} cm površine za ležanje, zato preporučujemo {size}.',
      exchange: 'Veličinu možeš besplatno zamijeniti u {n} noći.',
      reasonUpsized:
        'Sa {kg} kg blizu je gornje granice manje veličine, a budući da voli spavati ispružen, preporučujemo broj veću, da ima dovoljno prostora.',
      reasonBolster: 'Model S rubom je za pse koji spavaju sklupčani, vole se nasloniti ili su stariji: rub im daje oslonac za glavu i leđa.',
      reasonFlat: 'Model Ravni je za pse koji se vole ispružiti: bez ruba imaju cijelu površinu za ležanje.',
      smallTitle: 'Krevete za manje pse još pripremamo.',
      smallText:
        'Sa {kg} kg tvoj je pas manji od naše najmanje veličine M. Ipak se prijavi: kad bude dostupna manja veličina, saznaješ prvi.',
      imageAlt: 'Krevet DoggyJogi veličine {size}',
      placeholder: 'Ovdje dolazi fotografija kreveta veličine {size}',
      formTitle: 'Rezerviraj svoje mjesto na listi čekanja',
      restart: 'Riješi kviz ponovno',
    },
  },
  sizes: {
    title: 'Veličine i modeli',
    lead: 'Tvrdoća pjene prilagođena je veličini, pa veći krevet daje većem psu jednak oslonac. Svaka veličina dostupna je u oba modela.',
    caption: 'Veličine kreveta DoggyJogi',
    colSize: 'Veličina',
    colDims: 'Površina za ležanje',
    colWeight: 'Težina psa',
    weightRange: '{min}-{max} kg',
    weightOpen: '{min}+ kg',
    weightUpTo: 'do {max} kg',
    dimsNote: 'Dimenzije označavaju površinu za ležanje. Model S rubom izvana je 20 cm duži i 10 cm širi.',
    pick: 'Odaberi veličinu',
    visualCaption: '{size}: površina za ležanje {dims}, za pse {weight}',
    visualNote: 'Pogled sprijeda, model S rubom, u mjerilu.',
    price: 'Cijena će biti objavljena pri lansiranju. Prijavljeni na listu čekanja saznaju je prvi.',
    note: 'Prvih {count} na listi čekanja dobiva {percent} % popusta.',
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
        a: 'Vanjsku navlaku skineš i opereš u perilici na {temp} °C. Unutarnja vodootporna navlaka ostaje na pjeni i štiti je od tekućine. Kod oba modela vanjska navlaka se skida, kod modela S rubom zajedno s rubom.',
      },
      {
        q: 'Kako odabrati pravu veličinu?',
        a: 'Najlakše kvizom na ovoj stranici. Smjernica: do 12 kg veličina M, od 12 do 25 kg veličina L, od 25 do 40 kg veličina XL. Za pse iznad 40 kg XL je naša najveća veličina. Ako pas voli spavati ispružen i blizu je gornje granice, odaberi broj veću.',
      },
      {
        q: 'Koja je razlika između modela Ravni i S rubom?',
        a: 'Oba imaju isti madrac od dva sloja pjene. Ravni je bez ruba, za pse koji spavaju ispruženi. S rubom ima rub ugrađen u skidivu navlaku, za pse koji spavaju sklupčani, vole se nasloniti, i za starije pse.',
      },
      {
        q: 'Koliko će krevet koštati?',
        a: 'Cijena će biti objavljena pri lansiranju. Prijavljeni na listu čekanja saznaju je prvi, a prvih {count} dobiva {percent} % popusta.',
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
        a: 'Prijava na listu čekanja nije narudžba i ne obvezuje te na kupnju, pa pri narudžbi možeš odabrati bilo koju veličinu i model. Uvjete zamjene nakon kupnje objavljujemo pri lansiranju.',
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
      invalid: 'Prijava nije uspjela. Upiši ispravnu e-mail adresu, označi suglasnost i pokušaj ponovno.',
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
    brandOf: 'DoggyJogi je robna marka tvrtke {company}',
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
          'Pri prijavi na listu čekanja: e-mail adresu (obavezno), tvoje ime (neobavezno) i odgovore iz kviza (ime, pasmina, težina i dob psa, način spavanja, problemi s kretanjem, curenje urina, okvirni iznos koji bi izdvojio za krevet te preporučena veličina i model).',
          'Osim toga: jezik stranice, UTM oznake iz poveznice preko koje si došao na stranicu, vrijeme prijave, IP adresu i podatke o pregledniku. IP adresu koristimo za zaštitu od zlouporabe i kao dokaz privole.',
        ],
      },
      {
        h: 'Zašto ih prikupljamo',
        p: [
          'Da te obavijestimo o lansiranju i popustu za prve prijavljene te da procijenimo potražnju za pojedinim veličinama i modelima prije narudžbe zaliha.',
          'Pravna osnova je tvoja privola (članak 6. stavak 1. točka (a) GDPR-a), koju daješ kvačicom u obrascu. Privolu možeš bilo kada povući poveznicom za odjavu u svakoj poruci ili porukom na {email}.',
        ],
      },
      {
        h: 'Kome prosljeđujemo podatke',
        p: [
          'Omnisend (UAB Omnisend, Litva): pohrana kontakata i slanje e-pošte.',
          'Cloudflare (Cloudflare, Inc.): hosting stranice i obrada prijave.',
          'Google (Google Ireland Limited): pričuvna pohrana prijava u Google tablicama ako Omnisend nije dostupan.',
          'Meta (Meta Platforms Ireland Limited): pri prijavi Meti putem Conversions API-ja šaljemo sažetu (hashiranu) e-mail adresu, IP adresu, podatke o pregledniku te preporučenu veličinu i model, kako bismo izmjerili koji oglasi dovode prijave. Pravna osnova je tvoja privola (članak 6(1)(a) GDPR-a), koju daješ klikom na "Prihvati" na traci o kolačićima. Ako odbiješ kolačiće, Meti ništa ne šaljemo.',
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
        p: ['Do povlačenja privole, a najdulje 12 mjeseci nakon lansiranja. Ako do lansiranja ne dođe, podatke brišemo najkasnije 24 mjeseca nakon prijave.'],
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
