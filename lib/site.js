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
const PV='https://videos.pexels.com/video-files/'
export const HERO={home:{poster:'https://images.pexels.com/videos/9485000/pexels-photo-9485000.jpeg?auto=compress&cs=tinysrgb&w=1920',clips:[
  // solo i secondi mostrati, ritagliati e compressi (≈0,3–2,5 MB invece dei file interi di 4–21 MB)
  {src:'/hero-9485000-md.mp4',srcSm:'/hero-9485000-sm.mp4',srcLg:'/hero-9485000-lg.mp4',start:0,dur:2.8},
  {src:'/hero-18438145-md.mp4',srcSm:'/hero-18438145-sm.mp4',srcLg:'/hero-18438145-lg.mp4',start:0,dur:2.8},
  // foto reale: impianto fotovoltaico domestico realizzato da Matrix (la didascalia arriva dalla pagina)
  {img:'/fv-impianto-1600.webp',imgSm:'/fv-impianto-720.webp',dur:2.2},
]},
// Consulenza di cantiere: tecnici in cantiere che verificano il progetto insieme (Pexels, stesso servizio delle foto del sito)
cantiere:{src:PV+'8964792/8964792-hd_1280_720_25fps.mp4',srcSm:PV+'8964792/8964792-sd_960_540_25fps.mp4',srcLg:PV+'8964792/8964792-hd_1920_1080_25fps.mp4',poster:'https://images.pexels.com/videos/8964792/adult-analyzing-appoint-architect-8964792.jpeg?auto=compress&cs=tinysrgb&w=1920'}}
// Rendering 3D realizzati per Matrix (Blender), brevi e in ciclo
const R=n=>({src:`/3d-${n}.mp4`,srcSm:`/3d-${n}-sm.mp4`,poster:`/3d-${n}.webp`})
// didascalie delle cartoline (luoghi, uguali in tutte le lingue)
export const CARDS3=['Modena · centro storico','Bologna · i portici','Varenna · Lago di Como']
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
  pin:[8961133,8961034,4254166,12243093,37121405],          // 4 servizi, card fissate che si sovrappongono
  steps:[15764095,8961008,834892,8486906],       // ascolto, analisi, sviluppo, affiancamento
  why:[13680499,6285158,5858521,8486896],         // sostenibilità, multidisciplinarità, innovazione, affidabilità
  // Servizi
  servizi:4254158,
  // Materiali innovativi: getto e stesura del calcestruzzo, scelta dei campioni, cazzuola con malta,
  // case in miniatura con il simbolo del riciclo, casa in legno ben isolata con pannelli solari
  matHero:37121400,matS1:7505568,
  matCosa:[38561969,6990468,34452901],
  cards:[8470031,8488037,16659262,38067246,39120446],       // 4 servizi (foto diverse da quelle della Home)
  per:[8487361,8961130,8470060],                  // imprese, professionisti, committenti
  // Consulenza di cantiere
  consulenza2:8961003,
  when:[544965,9405477,14367420,13599821],        // prima di partire, criticità, fase specifica, tutto il progetto
  consBand:8961070,
  // Sicurezza e RSPP
  sicurezza2:8961028,sicDoc:8297534,sicGal:[39204813,19143940],sicurezza3:8961065,
  // Progettazione impianti: fotovoltaico, elettrici e speciali, PLC
  aree:[4254163,17842832,18471565],
  // Sanificazione: uffici, scuole, negozi, bar e ristoranti, palestre, hotel, studi medici, abitazioni
  dove:[6248967,8423422,8386666,11405225,11075080,40495414,8459996,7836571],
  // Chi siamo, Progetti, Contatti, FAQ
  geo:[20046689,38021376],                      // geotermia (pompa di calore), pannelli solari su tetto di tegole
  chap:[39618507,36700298,39533462,12530452],   // Home, capitoli a tutto schermo, tutti in Italia: Duomo e Ghirlandina di Modena, Bosco Verticale a Milano, palazzo veneziano con ponteggio, tetti di Napoli con pannelli solari
  cards3:[29201588,29575251,30440295],          // Home, cartoline nell'apertura: Modena centro storico, portici di Bologna, Varenna sul Lago di Como
  chi:33619203,                                  // Chi siamo: cantiere di restauro in un cortile storico italiano
  obiettivi:8961146,
  ambiti:[14341055,37636256,27134625,29988955,40908344], // residenziale, cemento armato, riqualificazioni, aziende, grandi cantieri
  contatti:8729997,faq:8961025,
})
// Video di sfondo Pexels: partono solo quando sono sullo schermo; versione leggera su telefono
const VF='https://videos.pexels.com/video-files/'
// tre misure: leggera (telefoni), HD (portatili), Full HD (schermi grandi e ad alta densità)
const VD=(id,hd,sd,lg,img)=>({src:`${VF}${id}/${id}-${hd}.mp4`,srcSm:`${VF}${id}/${id}-${sd}.mp4`,srcLg:`${VF}${id}/${id}-${lg}.mp4`,poster:`https://images.pexels.com/videos/${id}/${img||'pexels-photo-'+id}.jpeg?auto=compress&cs=tinysrgb&w=1920`})
export const VID={
  sicurezza:VD(8963855,'hd_1280_720_50fps','sd_960_540_25fps','hd_1920_1080_25fps'),   // occhiali e casco: i DPI
  band:VD(8964293,'hd_1280_720_25fps','sd_960_540_25fps','hd_1920_1080_25fps','architecture-back-builder-construction-8964293'),        // tecnico con casco in cantiere (fascia sicurezza in Home)
  impianti:VD(8853531,'hd_1280_720_24fps','sd_960_540_24fps','hd_1920_1080_24fps','adult-alternative-energy-appoint-building-8853531'),    // tecnici montano pannelli solari su un tetto
  // video ufficiale del purificatore UV2CAT (file nel sito, versione leggera per telefono)
  sanificazione:{src:'/sanificazione-uv2cat_2.mp4',srcSm:'/sanificazione-uv2cat-sm_2.mp4',poster:'/sanificazione-uv2cat.webp'},
}
// Immagini dei progetti del gruppo, pubblicate su areetecniche.it
const ATI='https://www.areetecniche.it/img/'
export const AT={bess:ATI+'prj/seing2.webp',fvCampi:ATI+'cod_00.webp',fvTavole:ATI+'prj/fv1.png',fv48:ATI+'prj/fv2.png',bess224:ATI+'prj/bess3.png',sse:ATI+'prj/sseut.png'}
export const CERTS=[{src:'/fgas.webp',w:286,h:232},{src:'/tesla.webp',w:480,h:355},{src:'/dispositivo-medico.svg',w:400,h:400}]
