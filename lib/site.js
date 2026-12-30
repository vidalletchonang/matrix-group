// Contatti diretti: chiamata, SMS e WhatsApp sullo stesso numero
export const PHONE={tel:'tel:+393713375663',sms:'sms:+393713375663',wa:'https://wa.me/393713375663'}
// Pagine social ufficiali
export const SOCIAL={fb:'https://www.facebook.com/matrixgroup.it',ig:'https://www.instagram.com/matrixgroup.it/'}
export const SITE={name:'MATRIX GROUP S.R.L.S.',piva:'04279440368',addr:'Via Tommaso Frignani 103-105-107, 41125 Modena (MO)',tel:'+39 371 337 5663',mail:'amministrazione@matrix-group.it'}

// Foto reali dei cantieri Matrix Group, ottimizzate in /public: [larghezza piccola, larghezza grande, altezza grande]
export const REAL={
  ponteggio:[720,1200,1380],
  copertura:[600,960,1280],
  piattaforma:[720,1600,1200],
  accumulo:[720,1600,1200],
  'fv-impianto':[720,960,590],
  'fv-tetto':[720,1280,960],
  impalcatura:[720,1600,1200],
  'cantiere-team':[720,1200,900],
  'consulenza-team':[720,1200,900],
  // cantiere concluso: palazzina residenziale riqualificata (foto del cantiere Matrix, ritoccate)
  'cantiere-facciata':[720,1059,915],
  'cantiere-facciata-ovest':[720,885,1042],
  'cantiere-recinzione':[720,1092,802],
  'cantiere-cortile':[720,1152,1536],
  'cantiere-ingresso':[720,1152,1536],
  'cantiere-annesso':[720,801,1177],
  'cantiere-scala':[720,1092,1476],
  'cantiere-gradini':[720,1152,1536],
}
// ordine delle foto nella galleria del cantiere (le didascalie sono in prog.case.caps, stesso ordine)
export const CASE=['cantiere-facciata','cantiere-cortile','cantiere-recinzione','cantiere-scala','cantiere-facciata-ovest','cantiere-ingresso','cantiere-annesso','cantiere-gradini']
// breve video del cantiere (stabilizzato e corretto), verticale
// video della geotermia (con audio, si avviano solo al clic)
export const GVID=[{src:'/geotermia-casa.mp4',poster:'/geotermia-casa.webp',dur:'1:00'},{src:'/geotermia-falda.mp4',poster:'/geotermia-falda.webp',dur:'0:31'},{src:'/geotermia-sonda.mp4',poster:'/geotermia-sonda.webp',dur:'1:05'}]
export const REEL={src:'/cantiere-reel2.mp4',srcSm:'/cantiere-reel2-sm.mp4',poster:'/cantiere-reel2.webp'}
// Video di sfondo delle hero (senza audio).
// Home: due riprese in drone Pexels (licenza libera, https://www.pexels.com/license/):
// volo su campi e impianti fotovoltaici → impianto agrivoltaico → foto reale di un nostro impianto domestico (8 s in tutto)
// video Pexels ospitati nel sito: tagliati (max 8 s) e compressi in 3 misure (telefono, portatile, schermo grande)
const LV=id=>({src:`/hero-${id}-md.mp4`,srcSm:`/hero-${id}-sm.mp4`,srcLg:`/hero-${id}-lg.mp4`})
export const HERO={home:{poster:'https://images.pexels.com/videos/8964794/pexels-photo-8964794.jpeg?auto=compress&cs=tinysrgb&w=1920',clips:[
  // un ambito per spezzone, 1,25 s ciascuno (10 s in tutto)
  {...LV(8964794),dur:1.25},   // cantiere: tecnici con casco e gilet leggono il progetto
  {...LV(39988461),dur:1.25},  // civile: casa in stile mediterraneo con ponteggio (foto Pexels animata)
  {...LV(9485000),dur:1.25},   // industria: campi fotovoltaici accanto a una zona industriale (video fornito da Matrix)
  {...LV(18438145),dur:1.25},  // energia: impianto fotovoltaico nel verde
  {...LV(8964793),dur:1.25},   // sicurezza: squadra con casco e imbracatura
  {...LV(8189161),dur:1.25},   // formazione: corsisti sorridenti che applaudono a fine corso, Portogallo
  {...LV(854116),dur:1.25},    // aria e comfort: aria fresca in una casa luminosa sul giardino
  {...LV(11834911),dur:1.25},  // materiali green: Bosco Verticale, Milano
]},
// Consulenza di cantiere: tecnici in cantiere che verificano il progetto insieme (Pexels, stesso servizio delle foto del sito)
cantiere:{...LV(8964792),poster:'https://images.pexels.com/videos/8964792/adult-analyzing-appoint-architect-8964792.jpeg?auto=compress&cs=tinysrgb&w=1920'}}
// Rendering 3D realizzati per Matrix (Blender), brevi e in ciclo
const R=n=>({src:`/3d-${n}.mp4`,srcSm:`/3d-${n}-sm.mp4`,poster:`/3d-${n}.webp`})
// didascalie delle cartoline (luoghi, uguali in tutte le lingue)
export const CARDS3=['Modena · centro storico','Bologna · i portici','Ferrara · Castello Estense']
export const R3D={cubo:R('cemento-green'),casa:R('fotovoltaico'),cant:R('cantiere')}
// Foto e video liberi da Pexels (https://www.pexels.com/license/).
// Regole: 1) ogni foto o video compare UNA SOLA VOLTA in tutto il sito (lo verifica scripts/check-media.mjs);
// 2) ogni immagine mostra esattamente ciò di cui parla il testo accanto;
// 3) stesso stile: luce naturale, persone reali al lavoro, casco e gilet ad alta visibilità.
const PXI=id=>typeof id==='string'?id:`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`
const P=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,Array.isArray(v)?v.map(PXI):PXI(v)]))
export const PX=P({
  // Home
  green:['/cemento-green.webp',4254168,32079707,13778197],   // impegno Green: cemento green (immagine fornita da Matrix), energia rinnovabile, aria sana, costruire sostenibile
  pin:[9618130,8853536,4254166,12243093,37121405],          // 4 servizi, card fissate che si sovrappongono
  steps:[5583620,7859776,9618454,8853499],       // ascolto, analisi, sviluppo, affiancamento
  why:[13680499,28247164,37929911,8853525],         // sostenibilità, multidisciplinarità, innovazione, affidabilità
  // Servizi
  servizi:4254158,
  // Materiali innovativi: getto e stesura del calcestruzzo, scelta dei campioni, cazzuola con malta,
  // case in miniatura con il simbolo del riciclo, casa in legno ben isolata con pannelli solari
  matHero:37121400,matS1:7505568,
  matCosa:[38561969,6990468,34452901],
  cards:[6615198,14613940,16659262,38067246,12635005],       // 4 servizi (foto diverse da quelle della Home)
  per:[4254167,9618456,20046692],                  // imprese, professionisti, committenti
  // Consulenza di cantiere
  consulenza2:4254161,
  when:[5583618,7859781,6124239,28829796],        // prima di partire, criticità, fase specifica, tutto il progetto
  consBand:6876534,
  // Sicurezza e RSPP
  sicurezza2:8853502,sicDoc:4254169,sicGal:[4254157,12956302],sicurezza3:14613939,
  // Progettazione impianti: fotovoltaico, elettrici e speciali, PLC
  aree:[4254163,17842832,18471565],
  // Sanificazione: uffici, scuole, negozi, bar e ristoranti, palestre, hotel, studi medici, abitazioni
  dove:[6248967,8423422,8386666,11405225,11075080,40495414,8459996,7836571],
  // Chi siamo, Progetti, Contatti, FAQ
  geo:[20046689,38021376],                      // geotermia (pompa di calore), pannelli solari su tetto di tegole
  chap:[39618507,36700298,39533462,12530452],   // Home, capitoli a tutto schermo, tutti in Italia: Duomo e Ghirlandina di Modena, Bosco Verticale a Milano, palazzo veneziano con ponteggio, tetti di Napoli con pannelli solari
  cards3:[29201588,29575251,40498045],          // Home, cartoline nell'apertura: Modena centro storico, portici di Bologna, Castello Estense di Ferrara
  chi:33619203,                                  // Chi siamo: cantiere di restauro in un cortile storico italiano
  obiettivi:8853513,
  ambiti:[12530460,18111488,5493675,29923348,27637329], // residenziale, cemento armato, riqualificazioni, aziende, grandi cantieri
  contatti:4254160,faq:32408717,
  sanHero:8297857,                               // Geotermia/solare/aria: ufficio luminoso con piante
  // Home: striscia di immagini in movimento, ognuna porta al suo servizio (indice in SV)
  strip:[4254171,8853541,8853474,28961744,12541077,4254159,8853507,4254172,9893731,8853503],
})
// Purificatori UVCAT: video ufficiale (con audio) e schede prodotto
export const UVV={src:'/uv2cat-video.mp4',poster:'/uv2cat-poster.webp'}
export const PROD={'uvcat':{img:'/uvcat-torre.webp',mod:0,video:true},'uvcat-mini':{img:'/uvcat-ufficio.avif',mod:1}}
export const STRIP_SV=[0,1,2,3,4,0,1,2,2,1]
// Video di sfondo Pexels: partono solo quando sono sullo schermo; versione leggera su telefono
// tre misure: leggera (telefoni), HD (portatili), Full HD (schermi grandi e ad alta densità)
const VD=(id,img)=>({...LV(id),poster:`https://images.pexels.com/videos/${id}/${img||'pexels-photo-'+id}.jpeg?auto=compress&cs=tinysrgb&w=1920`})
export const VID={
  sicurezza:VD(8963855),   // occhiali e casco: i DPI
  band:VD(8964293,'architecture-back-builder-construction-8964293'),        // tecnico con casco in cantiere (fascia sicurezza in Home)
  impianti:VD(8853531,'adult-alternative-energy-appoint-building-8853531'),    // tecnici montano pannelli solari su un tetto
}
// Immagini dei progetti del gruppo, pubblicate su areetecniche.it
const ATI='https://www.areetecniche.it/img/'
export const AT={bess:ATI+'prj/seing2.webp',fvCampi:ATI+'cod_00.webp',fvTavole:ATI+'prj/fv1.png',fv48:ATI+'prj/fv2.png',bess224:ATI+'prj/bess3.png',sse:ATI+'prj/sseut.png'}
export const CERTS=[{src:'/fgas.webp',w:286,h:232},{src:'/tesla.webp',w:480,h:355},{src:'/dispositivo-medico.svg',w:400,h:400}]
