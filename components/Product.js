import Link from 'next/link'
import {Hero,Cta,List,UvVideo,Photo} from './ui'
import {dict,meta,href} from '../lib/i18n'
import {PROD} from '../lib/site'
// Scheda prodotto dei purificatori UVCAT (una pagina per modello): dati dalla brochure e dai rapporti di prova Polycykle
export function prodMeta(lang,slug){const s=dict(lang).san,it=s.prod.items.find(x=>x.slug===slug);return meta(lang,'/servizi/sanificazione-aria/'+slug,it.name+' · '+it.sub,it.desc)}
export default function Product({lang,slug}){
  const t=dict(lang),s=t.san,pr=s.prod,it=pr.items.find(x=>x.slug===slug),P=PROD[slug],m=s.mod.items[P.mod],other=pr.items.find(x=>x.slug!==slug)
  return(<>
<Hero h={{eyebrow:s.s1.eyebrow.split('·')[0].trim(),title:[it.name+' ',it.sub],alt:it.alt}} t={t} lang={lang}/>
<section><div className="w grid2 top"><div><span className="eyebrow">{pr.spec}</span><h2>{it.name}</h2><p className="lead">{it.lead}</p><div className="models one"><div className="card"><h3>{m.t}</h3><p>{m.s}</p><dl>{m.d.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><p className="small">{s.mod.col}</p></div></div></div>
<div><Photo id={P.img} alt={it.alt} className={'img pimg-prod'+(P.video?' dark':'')} eager/>{!P.video&&<div style={{marginTop:22}}><div className="uvv-c"><img src="/dispositivo-medico.svg" width="120" height="120" alt={s.s1.cert.alt} loading="lazy"/><h3>CE · Classe I</h3><p>{s.s1.cert.t}</p><p className="small">{s.s1.note}</p></div></div>}</div></div>
{P.video&&<div className="w"><UvVideo s={s} pr={pr}/></div>}</section>
<section className="soft"><div className="w"><span className="eyebrow">{pr.how}</span><h2>{s.s1.h}</h2><p className="lead">{s.s1.lead}</p><div className="grid2 tech">{s.s1.items.map(([a,b])=><div className="card" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></div></section>
<section><div className="w grid2 top"><div><span className="eyebrow">{s.vant.eyebrow}</span><h2>{s.vant.h}</h2></div><List items={s.vant.items}/></div></section>
<section className="soft"><div className="w"><span className="eyebrow">{s.test.eyebrow}</span><h2>{s.test.h}</h2><div className="stats">{s.test.items.map(([n,p,src])=><div key={n}><b>{n}</b><p>{p}</p><small>{src}</small></div>)}</div></div></section>
<section className="msv-s"><div className="w"><span className="eyebrow">{pr.other}</span>
<Link className="nxt" href={href(lang,'/servizi/sanificazione-aria/'+other.slug)}><small>{pr.sheet}</small><b>{other.name} · {other.sub}</b><i aria-hidden="true">→</i></Link>
<p><Link className="lnk" href={href(lang,'/servizi/sanificazione-aria')}>← {pr.back}</Link></p></div></section>
<Cta t={t} lang={lang} c={s.cta}/></>)}
