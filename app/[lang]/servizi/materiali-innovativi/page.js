import {Hero,Photo,Cta,Fig,More} from '../../../../components/ui'
import {PX} from '../../../../lib/site'
import {dict,meta} from '../../../../lib/i18n'
// Materiali innovativi: cemento green e soluzioni a basso impatto ambientale
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang).mat;return meta(lang,'/servizi/materiali-innovativi',t.meta.title,t.meta.desc)}
export default async function Page({params}){const {lang}=await params;const t=dict(lang);const s=t.mat
  return(<>
<Hero img={PX.matHero} h={s.hero} t={t} lang={lang}/>
<section><div className="w grid2"><div><span className="eyebrow">{s.s1.eyebrow}</span><h2>{s.s1.h}</h2><p className="lead">{s.s1.lead}</p></div>
<Photo id={PX.matS1} alt={s.s1.alt} ratio="4/3"/></div></section>
<section className="soft"><div className="w"><span className="eyebrow">{s.cosa.eyebrow}</span><h2>{s.cosa.h}</h2>
<div className="grid3" style={{marginTop:30}}>{s.cosa.items.map(([a,b],i)=><Fig key={a} id={PX.matCosa[i]}><h3>{a}</h3><p>{b}</p></Fig>)}</div></div></section>
<section><div className="w"><span className="eyebrow">{s.fasi.eyebrow}</span><h2>{s.fasi.h}</h2>
<div className="steps three">{s.fasi.items.map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></div></section>
<section className="soft"><div className="w"><div className="box"><span className="eyebrow">{s.box.eyebrow}</span><h3>{s.box.h}</h3><p>{s.box.p1}</p><p>{s.box.p2}</p></div></div></section>
<More t={t} lang={lang} cur="/servizi/materiali-innovativi"/>
<Cta t={t} lang={lang} c={s.cta}/></>)}
