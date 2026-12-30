import Link from 'next/link'
import Dock from './Dock'
import {REAL,CERTS,PHONE,SITE,SOCIAL,UVV} from '../lib/site'
import {E,href} from '../lib/i18n'

const u=(id,w)=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=66`
// id = chiave di REAL (foto reale in /public) oppure id Unsplash
function img(id,big){
  // foto Pexels: formato WebP (più nitido a parità di peso) e misure fino a 3200 px, così anche gli schermi ad alta densità
  // (Retina, telefoni recenti) ricevono un'immagine nitida; il browser sceglie da solo la misura giusta
  if(id.startsWith('https://images.pexels.com/')){const w=n=>id.replace(/w=\d+/,'w='+n)+'&fm=webp'
    return big?{src:w(1920),srcSet:`${w(960)} 960w, ${w(1600)} 1600w, ${w(2400)} 2400w, ${w(3200)} 3200w`}:{src:w(1280),srcSet:`${w(640)} 640w, ${w(1024)} 1024w, ${w(1600)} 1600w, ${w(2048)} 2048w`}}
  if(id.startsWith('/')||id.startsWith('http'))return{src:id} // immagine singola (in /public o su un sito del gruppo)
  const r=REAL[id]
  if(r)return{src:`/${id}-${big?1600:720}.webp`,srcSet:`/${id}-720.webp ${r[0]}w, /${id}-1600.webp ${r[1]}w`}
  return big?{src:u(id,1600),srcSet:`${u(id,800)} 800w, ${u(id,1600)} 1600w, ${u(id,2200)} 2200w`}:{src:u(id,1024),srcSet:`${u(id,640)} 640w, ${u(id,1024)} 1024w, ${u(id,1600)} 1600w`}
}

// to: l'immagine diventa un link alla pagina che la spiega (label = nome del link per i lettori di schermo)
export function Photo({id,alt,className='img',eager,ratio,big,sizes='(max-width:820px) 100vw, 50vw',to,label}){
  const im=<img {...img(id,big)} sizes={sizes} alt={alt} loading={eager?'eager':'lazy'} decoding="async"/>
  if(to)return(<Link href={to} className={className+' img-a'} style={ratio?{aspectRatio:ratio}:undefined} aria-label={label||undefined}>{im}</Link>)
  return(<div className={className} style={ratio?{aspectRatio:ratio}:undefined}>{im}</div>)}

// h = sezione hero del dizionario: {eyebrow,title,text,alt}
export function Hero({h,img:id,pos,big,t,lang,children,ctas}){
  return(<div className={`hero${big?'':' sm'}`}>
    {id&&<img className="bg" {...img(id,true)} sizes="100vw" alt={h.alt||''} fetchPriority="high" style={pos?{objectPosition:pos}:undefined}/>}
    {children}
    <div className="in">{h.eyebrow&&<span className="eyebrow light">{h.eyebrow}</span>}<h1>{E(h.title)}</h1>{h.text&&<p>{h.text}</p>}
      {big&&<span className="scue" aria-hidden="true"><i/></span>}
      {ctas&&!big&&<div className="ctas">{ctas.map(([l,u],i)=><Link key={u} className={'btn'+(i?' o':'')} href={u}>{l}</Link>)}</div>}
      {big&&<div className="ctas"><Link className="btn" href={href(lang,'/contatti')+'?r=preventivo#modulo'}>{t.q.btn}</Link><Link className="btn o" href={href(lang,'/servizi')}>{t.hero.cta2}</Link></div>}</div>
  </div>)}

export const List=({items})=><ul className="lst">{items.map(x=><li key={x}>{x}</li>)}</ul>

// Invito finale: modulo, chiamata diretta o WhatsApp
export const Cta=({t,lang,c})=><section className="cta"><div className="w"><span className="eyebrow">{t.cta.eyebrow}</span><h2>{E((c||t.cta).title)}</h2><p>{(c||t.cta).text}</p><div className="ctas"><Link className="btn" href={href(lang,'/contatti')+'?r=preventivo#modulo'}>{t.q.btn}</Link><a className="btn o" href={PHONE.tel}><Icon n="tel"/>{t.ct.call} {SITE.tel}</a><a className="btn o" href={waUrl(t.ct.msg)} target="_blank" rel="noopener"><Icon n="wa"/>WhatsApp</a></div></div>
  {/* sigillo rotante: scorciatoia al preventivo (solo schermi grandi) */}
  <Link className="rbadge" href={href(lang,'/contatti')+'?r=preventivo#modulo'} aria-label={t.q.btn} tabIndex={-1}><svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="rbp" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"/></defs><text><textPath href="#rbp" textLength="460">{(t.q.btn+' · Matrix Group · ').toUpperCase()}</textPath></text></svg><b aria-hidden="true">→</b></Link></section>

export function Concept({labels,aria}){
  return(<svg className="dg" viewBox="0 0 400 300" role="img" aria-label={aria}>{labels.map((tx,i)=>{const a=i*Math.PI/3-Math.PI/2,x=+(200+Math.cos(a)*115).toFixed(1),y=+(150+Math.sin(a)*105).toFixed(1);return <g key={tx}><line x1="200" y1="150" x2={x} y2={y} stroke="var(--acc)" strokeWidth="1.5" opacity=".6"/><circle cx={x} cy={y} r="7" fill="var(--bg)" stroke="var(--acc)" strokeWidth="2"/><text x={x} y={y+(y<150?-16:24)} textAnchor="middle">{tx}</text></g>})}<circle cx="200" cy="150" r="30" fill="var(--acc)"/><text x="200" y="157" textAnchor="middle" style={{fill:'var(--accink)',font:'700 22px var(--hf)'}}>M</text></svg>)}

const SV=['/servizi/consulenza-cantiere','/servizi/sicurezza-rspp','/servizi/progettazione-impianti','/servizi/sanificazione-aria','/servizi/materiali-innovativi']
// imgs: una foto diversa per ogni pagina (nessuna immagine ripetuta nel sito); foto decorative, il testo della card basta
// Card dei 4 servizi (pagina Servizi): ogni pagina passa le sue foto, così nessuna si ripete
export function ServiceCards({t,lang,imgs}){return(<div className="svcs">{t.svc.map((s,i)=><Link className="svc" href={href(lang,SV[i])} key={s.t}><Photo id={imgs[i]} alt=""/><h3>{s.t}</h3><p>{s.p}</p><div className="chips">{s.c.map(x=><i key={x}>{x}</i>)}</div><span className="more">{t.more}</span></Link>)}</div>)}

// Home: i 4 servizi come card a tutto schermo che, scorrendo, salgono una sopra l'altra (come nel sito di riferimento).
// La sezione resta "fissata" per l'altezza di una schermata per card; la barra in basso mostra l'avanzamento.
// Senza JavaScript o con "riduci movimento" le card si leggono semplicemente una dopo l'altra.
export function Pin({t,lang,imgs}){const n=t.svc.length
  return(<section className="pin" id="pin" style={{'--n':n}}><div className="pin-track"><div className="pin-sticky"><div className="pin-stage">
    {t.svc.map((s,i)=><article className="pcard" key={s.t} style={{zIndex:i+1}}>
      <Link href={href(lang,SV[i])} className="pimg img-a" aria-label={s.t} tabIndex={-1}><img {...img(imgs[i],true)} sizes="100vw" alt="" loading="lazy" decoding="async"/></Link>
      <div className="pbody"><span className="pno">{String(i+1).padStart(2,'0')}<small>/{String(n).padStart(2,'0')}</small></span>
        <h3>{s.t}</h3><p>{s.p}</p><div className="ptags">{s.c.map(x=><span key={x}>{x}</span>)}</div>
        <Link className="pmore" href={href(lang,SV[i])}>{t.more}</Link></div>
    </article>)}
  </div><div className="pin-prog" aria-hidden="true"><i/></div></div></div></section>)}

// Fotografia accanto a un breve testo (passi, ambiti, luoghi…): l'immagine accompagna il titolo che la descrive
export const Fig=({id,children,ratio='4/3',to,label})=>{const im=<img {...img(id)} sizes="(max-width:820px) 100vw, 33vw" alt="" loading="lazy" decoding="async"/>
  return(<figure className="fig">{to?<Link href={to} className="img img-a" style={{aspectRatio:ratio}} aria-label={label}>{im}</Link>:<div className="img" style={{aspectRatio:ratio}}>{im}</div>}{children}</figure>)}

// Valori in dissolvenza su foto a tutto schermo, con frecce e pallini (scorre da solo ogni 7 secondi)
export function Slides({items,imgs,eyebrow,h,sl}){
  return(<section className="qs" aria-roledescription="carousel" aria-label={h}>
    {imgs.map((id,i)=><img key={id} className={`qs-bg${i?'':' on'}`} {...img(id,true)} sizes="100vw" alt="" loading="lazy" decoding="async"/>)}
    <div className="w"><span className="eyebrow light">{eyebrow}</span><h2>{h}</h2>
      <div className="qs-stage">{items.map(([a,b],i)=><div key={a} className={`qs-s${i?'':' on'}`} aria-hidden={i?'true':undefined}><span className="qs-no">{String(i+1).padStart(2,'0')}</span><h3>{a}</h3><p>{b}</p></div>)}</div>
      <div className="qs-nav"><button type="button" className="qs-prev" aria-label={sl.prev}>‹</button>{items.map(([a],i)=><button type="button" key={a} className={`qs-dot${i?'':' on'}`} aria-label={a}/>)}<button type="button" className="qs-next" aria-label={sl.next}>›</button></div>
    </div></section>)}

export function Certs({c,compact}){
  return(<div className={`certs${compact?' compact':''}`}>
    {!compact&&<div><span className="eyebrow">{c.eyebrow}</span><h2>{c.h}</h2><p className="lead">{c.p}</p></div>}
    <ul>{c.items.map((x,i)=><li key={x.t}><img src={CERTS[i].src} width={CERTS[i].w} height={CERTS[i].h} alt={x.alt} loading="lazy" decoding="async"/><span>{x.t}</span></li>)}</ul>
  </div>)}

// Icone semplici (SVG in linea, nessun file da caricare)
const IC={
  tel:<path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.57 3.6a1 1 0 0 1-.25 1z" fill="currentColor"/>,
  sms:<path d="M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8l-4 3v-3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 6.5a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01zm5 0a1.5 1.5 0 1 0 0 .01z" fill="currentColor"/>,
  wa:<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8s-.39-.12-.55.12-.63.8-.78.96-.29.19-.53.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.34a.45.45 0 0 0-.02-.43c-.06-.12-.55-1.33-.76-1.82s-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.7 2.7 0 0 0-.85 2.02 4.7 4.7 0 0 0 1 2.5 10.8 10.8 0 0 0 4.13 3.65c1.54.66 2.14.72 2.9.6a2.5 2.5 0 0 0 1.65-1.16 2 2 0 0 0 .14-1.16c-.06-.1-.22-.16-.47-.28z" fill="currentColor"/>,
  fb:<path d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6A21 21 0 0 0 14.6 2.5C12.2 2.5 10.6 4 10.6 6.6v1.9H8V11.7h2.6V21.5H14v-9.8h2.6l.4-3.2z" fill="currentColor"/>,
  ig:<g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none"/></g>,
}
export const Icon=({n})=><svg viewBox="0 0 24 24" aria-hidden="true">{IC[n]}</svg>
const waUrl=msg=>`${PHONE.wa}?text=${encodeURIComponent(msg)}`

// Tre modi per contattarci: chiamata, SMS, WhatsApp (c = dizionario ct)
export function ContactButtons({c}){
  return(<div className="ctbtns">
    <a className="ctb" href={PHONE.tel}><Icon n="tel"/>{c.call} <span>{SITE.tel}</span></a>
    <a className="ctb" href={PHONE.sms}><Icon n="sms"/>{c.sms}</a>
    <a className="ctb wa" href={waUrl(c.msg)} target="_blank" rel="noopener"><Icon n="wa"/>{c.wa}</a>
  </div>)}

// Link alle pagine Facebook e Instagram (label = testo "Seguici" nella lingua)
export const Social=({label,className='social'})=><div className={className}>{label&&<span>{label}</span>}<a href={SOCIAL.fb} target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><Icon n="fb"/></a><a href={SOCIAL.ig} target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><Icon n="ig"/></a></div>

// Pulsante WhatsApp fisso in basso a destra, su tutte le pagine
export const WaFloat=({c,lang,cta})=><Dock label={c.open} close={c.x} hi={c.hi}>
  <a className="dk-i" href={PHONE.tel} style={{'--k':2}}><span>{c.call}</span><b><Icon n="tel"/></b></a>
  <a className="dk-i wa" href={waUrl(c.msg)} target="_blank" rel="noopener" style={{'--k':1}}><span>WhatsApp</span><b><Icon n="wa"/></b></a>
  <Link className="dk-i q" href={href(lang,'/contatti')+'#modulo'} style={{'--k':0}}><span>{cta||c.q}</span><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg></b></Link>
</Dock>

// Striscia di immagini che scorre da sola (due file in direzioni opposte): ogni foto porta al suo servizio.
// Le copie per il ciclo continuo vengono aggiunte nel browser (Extra.js), così nell'HTML ogni immagine compare una volta.
export function Strip({t,lang,imgs,sv,label}){
  const nm=[t.footer.cons,t.footer.sic,t.footer.prog,t.footer.san,t.footer.mat],half=Math.ceil(imgs.length/2)
  const row=(a,rev)=><div className={'strip-row'+(rev?' rev':'')}><div className="strip-track">{a.map(([id,k])=><Link key={id} className="strip-i" href={href(lang,SV[k])}><img {...img(id)} sizes="(max-width:820px) 60vw, 26vw" alt="" loading="lazy" decoding="async"/><span>{nm[k]}<i aria-hidden="true">→</i></span></Link>)}</div></div>
  const all=imgs.map((id,i)=>[id,sv[i]])
  return(<section className="strip" aria-label={label[0]}><div className="w"><span className="eyebrow">{label[0]}</span><h2>{label[1]}</h2></div>{row(all.slice(0,half))}{row(all.slice(half),true)}</section>)}

// Video ufficiale UVCAT affiancato alla certificazione CE (il video si carica solo quando si preme play)
export function UvVideo({s,pr}){
  return(<div className="uvv"><figure className="uvv-v"><div className="gv"><video controls preload="none" playsInline poster={UVV.poster} src={UVV.src}/><span className="dur">0:55</span></div><figcaption><b>{pr.vid}</b> {pr.vidn}</figcaption></figure>
    <div className="uvv-c"><img src="/dispositivo-medico.svg" width="120" height="120" alt={s.s1.cert.alt} loading="lazy"/><h3>CE · Classe I</h3><p>{s.s1.cert.t}</p><p className="small">{s.s1.note}</p></div></div>)}

// Servizi collegati: in fondo a ogni pagina, gli altri servizi e il "prossimo passo"
export function More({t,lang,cur,pg}){
  const nm=[t.footer.cons,t.footer.sic,t.footer.prog,t.footer.san,t.footer.mat],ci=SV.indexOf(cur),nx=ci<0?-1:(ci+1)%SV.length
  return(<section className="msv-s"><div className="w">
    <span className="eyebrow">{t.nav.moreE}</span><h2>{t.nav.moreH}</h2>
    {nx>=0&&<Link className="nxt" href={href(lang,SV[nx])}><small>{t.nav.next}</small><b>{nm[nx]}</b><i aria-hidden="true">→</i></Link>}
    <div className="msv">{SV.map((p,i)=>i===ci||i===nx?null:<Link key={p} className="msc" href={href(lang,p)}><span className="msn">{String(i+1).padStart(2,'0')}</span><b>{nm[i]}</b><small>{t.nav.dd[i]}</small><i aria-hidden="true">→</i></Link>)}</div>
    <p className="msv-also"><span>{t.nav.also}</span>{[['/chi-siamo',t.nav.chi],['/progetti',t.nav.progetti],['/faq',t.nav.faq],['/contatti',t.nav.contatti]].filter(([p])=>p!==pg).map(([p,l])=><Link key={p} href={href(lang,p)}>{l} →</Link>)}</p>
  </div></section>)}
