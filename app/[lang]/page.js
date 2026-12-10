import Link from 'next/link'
import {Hero,Photo,Cta,Concept,Pin,Fig,Slides,Certs} from '../../components/ui'
import HeroVideo from '../../components/HeroVideo'
import {HERO,PX,VID} from '../../lib/site'
import {dict,href,meta} from '../../lib/i18n'
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang);return meta(lang,'/',{absolute:t.meta.title},t.meta.desc)}
export default async function Home({params}){const {lang}=await params;const t=dict(lang);const h=t.home
  return(<>
<Hero big h={{title:h.title,text:h.text}} t={t} lang={lang}><HeroVideo {...HERO.home} clips={HERO.home.clips.map(c=>c.img?{...c,label:t.prog.real.items[2].t}:c)} t={t.video}/></Hero>
<section><div className="w"><span className="eyebrow">{h.s1.eyebrow}</span><h2>{h.s1.h}</h2><p className="lead">{h.s1.lead}</p></div></section>
<Pin t={t} lang={lang} imgs={PX.pin}/>
<div className="mq" aria-hidden="true"><span>{h.mq.repeat(4)}</span><span>{h.mq.repeat(4)}</span></div>
<section className="soft"><div className="w grid2"><div><span className="eyebrow">{h.name.eyebrow}</span><h2>{h.name.h}</h2><div className="leads">{h.name.lead.map(x=><p className="lead" key={x}>{x}</p>)}</div><Link className="more" href={href(lang,'/chi-siamo')}>{h.name.link}</Link></div><Concept labels={h.concept} aria={h.conceptAria}/></div></section>
<section><div className="w"><span className="eyebrow">{h.steps.eyebrow}</span><h2>{h.steps.h}</h2><div className="steps pics">{h.steps.items.map(([a,b],i)=><div key={a}><Fig id={PX.steps[i]}/><h3>{a}</h3><p>{b}</p></div>)}</div></div></section>
<section className="soft"><div className="w feat"><div><span className="eyebrow">{h.real.eyebrow}</span><h2>{h.real.h}</h2><p className="lead">{h.real.lead}</p><Link className="more" href={href(lang,'/progetti')}>{h.real.link}</Link><Certs c={t.certs} compact/></div>
<figure><Photo id="impalcatura" alt={h.real.alt}/><figcaption>{h.real.cap}</figcaption></figure></div></section>
<section className="band"><HeroVideo {...VID.band} t={t.video}/><div className="w"><span className="eyebrow light">{h.band.eyebrow}</span><h2>{h.band.h}</h2><p>{h.band.p}</p><Link className="btn" href={href(lang,'/servizi/sicurezza-rspp')}>{h.band.btn}</Link></div></section>
<Slides items={h.why.items} imgs={PX.why} eyebrow={h.why.eyebrow} h={h.why.h} sl={t.sl}/>
<Cta t={t} lang={lang}/></>)}
