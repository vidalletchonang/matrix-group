import {Hero,Photo,Cta,Fig,More} from '../../../components/ui'
import {PX,CASE,REEL} from '../../../lib/site'
import Reel from '../../../components/Reel'
import {dict,meta,href} from '../../../lib/i18n'
// Ogni foto compare una sola volta nel sito: qui copertura e ponteggio (indici di prog.real.items);
// l'accumulo è in Home accanto alle certificazioni, il fotovoltaico nel video della Home
const REALG=[[0,'copertura'],[3,'impalcatura']]
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang).prog;return meta(lang,'/progetti',t.meta.title,t.meta.desc)}
export default async function Page({params}){const {lang}=await params;const t=dict(lang);const p=t.prog
  return(<>
<Hero img="fv-tetto" h={p.hero} t={t} lang={lang}/>
<section><div className="w"><span className="eyebrow">{p.real.eyebrow}</span><h2>{p.real.h}</h2><p className="lead">{p.real.lead}</p>
<div className="gal two">{REALG.map(([i,id])=>{const a=p.real.items[i];return <article key={a.t} className="tall"><Photo id={id} alt={a.alt} sizes="(max-width:820px) 100vw, 420px"/><div className="t"><h3>{a.t}</h3><p>{a.p}</p></div></article>})}</div></div></section>
{/* un nostro cantiere concluso: video verticale accanto al racconto, poi la galleria delle foto */}
<section className="soft case"><div className="w"><div className="case-top"><div><span className="eyebrow">{p.case.eyebrow}</span><h2>{p.case.h}</h2><p className="lead">{p.case.lead}</p>
<ul className="case-tags">{p.case.tags.map(x=><li key={x}>{x}</li>)}</ul>
<div className="case-pts">{p.case.pts.map(([a,b],i)=><div key={a}><span>{String(i+1).padStart(2,'0')}</span><h3>{a}</h3><p>{b}</p></div>)}</div></div><Reel {...REEL} label={p.case.reel}/></div>
<div className="case-gal">{CASE.map((id,i)=><figure key={id}><Photo id={id} alt={p.case.caps[i]} sizes="(max-width:820px) 50vw, 300px"/><figcaption>{p.case.caps[i]}</figcaption></figure>)}</div></div></section>
<section className="soft"><div className="w"><span className="eyebrow">{p.s1.eyebrow}</span><h2>{p.s1.h}</h2><p className="lead">{p.s1.lead}</p>
<div className="grid3" style={{marginTop:30}}>{p.items.map((a,i)=><div className="card pic" key={a.t}><Fig id={PX.ambiti[i]} to={href(lang,['/servizi/consulenza-cantiere','/servizi/materiali-innovativi','/servizi/consulenza-cantiere','/servizi/sicurezza-rspp','/servizi/consulenza-cantiere'][i])} label={a.t}/><h3>{a.t}</h3><p>{a.p}</p></div>)}</div></div></section>
<More t={t} lang={lang} cur={null} pg="/progetti"/>
<Cta t={t} lang={lang} c={p.cta}/></>)}
