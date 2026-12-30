import Link from 'next/link'
import {Hero,Photo,Cta,More} from '../../../components/ui'
import {PX,SITE} from '../../../lib/site'
import {dict,meta,href} from '../../../lib/i18n'
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang).chi;return meta(lang,'/chi-siamo',t.meta.title,t.meta.desc)}
// ogni blocco della pagina porta a una pagina che lo approfondisce
const WHAT=['/servizi/consulenza-cantiere','/servizi/sicurezza-rspp','/servizi/progettazione-impianti']
const STEP=['/contatti','/servizi','/servizi/consulenza-cantiere','/progetti']
const OB=['/servizi','/progetti','/servizi/consulenza-cantiere','/servizi/sicurezza-rspp','/servizi/progettazione-impianti','/servizi/materiali-innovativi','/contatti']
const VAL=['/servizi','/progetti','/servizi/progettazione-impianti','/faq','/servizi/consulenza-cantiere','/servizi/sicurezza-rspp','/contatti']
const Arr=()=><i aria-hidden="true">→</i>
export default async function Page({params}){const {lang}=await params;const t=dict(lang);const c=t.chi,x=c.x,L=p=>href(lang,p)
  return(<>
<Hero img={PX.chi} pos="50% 55%" h={c.hero} t={t} lang={lang} ctas={[[x.cta[0],L('/servizi')],[x.cta[1],L('/progetti')]]}/>
<section><div className="w grid2"><div><span className="eyebrow">{c.s1.eyebrow}</span><h2>{c.s1.h}</h2><p className="lead">{c.s1.lead}</p><Link className="more" href={L('/progetti')}>{x.cta[1]} →</Link></div><Photo id="cantiere-team" alt={c.s1.alt} to={L('/progetti')} label={x.cta[1]}/></div></section>
<section className="cs-what"><div className="w"><span className="eyebrow light">{x.what.eyebrow}</span><h2>{x.what.h}</h2>
  <div className="cs-w3">{x.what.items.map(([a,b],i)=><Link key={a} className="cs-wc" href={L(WHAT[i])}><span className="cs-n">{String(i+1).padStart(2,'0')}</span><h3>{a}</h3><p>{b}</p><span className="cs-go">{t.more}</span></Link>)}</div></div></section>
<section><div className="w cs-mv"><div className="cs-q"><span className="eyebrow">Mission</span><p>{c.mission}</p></div><div className="cs-q v"><span className="eyebrow">Vision</span><p>{c.vision}</p></div></div></section>
<section className="soft"><div className="w"><span className="eyebrow">{x.method.eyebrow}</span><h2>{x.method.h}</h2>
  <ol className="cs-steps">{x.method.items.map(([a,b],i)=><li key={a}><Link href={L(STEP[i])}><span className="cs-n">{String(i+1).padStart(2,'0')}</span><h3>{a}</h3><p>{b}</p><Arr/></Link></li>)}</ol></div></section>
<section><div className="w grid2 top"><div><span className="eyebrow">{c.ob.eyebrow}</span><h2>{c.ob.h}</h2><Photo id={PX.obiettivi} alt={c.ob.alt} to={L('/servizi')} label={x.cta[0]}/></div>
  <ul className="lst cs-ol">{c.ob.items.map((it,i)=><li key={it}><Link href={L(OB[i])}>{it}<Arr/></Link></li>)}</ul></div></section>
<section id="valori" className="soft"><div className="w"><span className="eyebrow">{c.val.eyebrow}</span><h2>{c.val.h}</h2>
  <div className="cs-val">{c.val.items.map(([a,b],i)=><Link className="cs-vc" key={a} href={L(VAL[i])}><span className="cs-n">{String(i+1).padStart(2,'0')}</span><h3>{a}</h3><p>{b}</p><Arr/></Link>)}</div></div></section>
<section><div className="w cs-where"><div><span className="eyebrow">{x.where.eyebrow}</span><h2>{x.where.h}</h2><p className="lead">{x.where.p}</p><p className="cs-addr">{SITE.addr}</p></div>
  <div className="cs-links">{[['/contatti',0],['/progetti',1],['/faq',2]].map(([p,k])=><Link key={p} className="msc" href={L(p)}><b>{x.where.links[k]}</b><Arr/></Link>)}</div></div></section>
<More t={t} lang={lang} cur={null} pg="/chi-siamo"/>
<Cta t={t} lang={lang}/></>)}
