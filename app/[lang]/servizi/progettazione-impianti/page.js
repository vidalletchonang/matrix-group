import {Hero,Photo,Cta,List,Fig,More} from '../../../../components/ui'
import HeroVideo from '../../../../components/HeroVideo'
import Clip3D from '../../../../components/Clip3D'
import {AT,PX,VID,R3D} from '../../../../lib/site'
import {dict,meta} from '../../../../lib/i18n'
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang).prg;return meta(lang,'/servizi/progettazione-impianti',t.meta.title,t.meta.desc)}
export default async function Page({params}){const {lang}=await params;const t=dict(lang);const s=t.prg
  return(<>
<Hero h={s.hero} t={t} lang={lang}><HeroVideo {...VID.impianti} t={t.video}/></Hero>
<section><div className="w"><div className="g3d"><div><span className="eyebrow">{s.s1.eyebrow}</span><h2>{s.s1.h}</h2><p className="lead">{s.s1.lead}</p></div><Clip3D {...R3D.casa} label={t.r3d.casa}/></div>
<div className="steps three">{s.fasi.items.map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></div></section>
<section className="soft"><div className="w"><span className="eyebrow">{s.aree.eyebrow}</span><h2>{s.aree.h}</h2>
<div className="grid3" style={{marginTop:30}}>{s.aree.items.map((a,i)=><div className="card pic" key={a.t}><Fig id={PX.aree[i]}/><h3>{a.t}</h3><p>{a.p}</p><List items={a.l}/></div>)}</div></div></section>
<section><div className="w"><span className="eyebrow">{s.prj.eyebrow}</span><h2>{s.prj.h}</h2><p className="lead">{s.prj.lead}</p>
<div className="gal">{s.prj.items.map((a,i)=><article key={a.t}><Photo id={[AT.fv48,AT.bess224,AT.sse][i]} alt={a.alt} sizes="(max-width:820px) 100vw, 33vw"/><div className="t"><h3>{a.t}</h3><p>{a.p}</p></div></article>)}</div></div></section>
<section className="soft"><div className="w"><div className="box"><span className="eyebrow">{s.box.eyebrow}</span><h3>{s.box.h}</h3><p>{s.box.p1}</p><p>{s.box.p2}</p></div></div></section>
<More t={t} lang={lang} cur="/servizi/progettazione-impianti"/>
<Cta t={t} lang={lang} c={s.cta}/></>)}
