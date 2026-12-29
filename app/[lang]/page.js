import Link from 'next/link'
import {Hero,Photo,Cta,Concept,Pin,Fig,Slides,Certs,Strip} from '../../components/ui'
import HeroVideo from '../../components/HeroVideo'
import Clip3D from '../../components/Clip3D'
import {HERO,PX,VID,R3D,CARDS3,STRIP_SV} from '../../lib/site'
import {dict,href,meta} from '../../lib/i18n'
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang);return meta(lang,'/',{absolute:t.meta.title},t.meta.desc)}
// foglia: simbolo del nostro impegno Green
const Leaf=()=><svg className="leaf" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4C11 4 5 8.5 5 15c0 1.6.4 3 1.1 4.2C7.5 14.5 11 11 15.5 9.5 12 11.5 9 15 7.8 20.4 9 21 10.4 21.3 12 21.3 18.5 21.3 20 13 20 4z" fill="currentColor"/></svg>
export default async function Home({params}){const {lang}=await params;const t=dict(lang);const h=t.home
  return(<>
<Hero big h={{title:h.title,text:h.text}} t={t} lang={lang}><HeroVideo {...HERO.home} t={t.video} chapters={h.vch.map((l,i)=>({label:l,href:href(lang,['/servizi/consulenza-cantiere','/servizi/consulenza-cantiere','/servizi/progettazione-impianti','/servizi/progettazione-impianti','/servizi/sicurezza-rspp','/servizi/sicurezza-rspp','/servizi/sanificazione-aria','/servizi/materiali-innovativi'][i])}))}/>
{/* cartoline dall'Italia, come appunti di viaggio (solo schermi grandi) */}
<div className="pcs" aria-hidden="true">{PX.cards3.map((id,i)=><figure key={id} className={'pc pc'+i}><Photo id={id} alt="" sizes="320px"/><figcaption>{CARDS3[i]}</figcaption>{i===2&&<b>Italia.</b>}</figure>)}</div>
</Hero>
{/* capitoli a tutto schermo: le immagini si alternano mentre si scorre, una frase per ciascuna */}
<section className="chap" style={{'--n':h.ch.length}} aria-label={h.green.eyebrow}><div className="chap-st">
{h.ch.map(([tx,lk,pt],i)=><div key={pt} className={'chap-i'+(i?'':' on')}><Photo id={PX.chap[i]} alt="" big className="chap-img" sizes="100vw" to={href(lang,pt)} label={lk}/>
<p><span className="chap-n">{String(i+1).padStart(2,'0')} / {String(h.ch.length).padStart(2,'0')}</span>{tx}<Link href={href(lang,pt)}>{lk} →</Link></p></div>)}
</div></section>
<section className="green"><div className="w"><div className="g3d"><div><span className="eyebrow"><Leaf/>{h.green.eyebrow}</span><h2>{h.green.h}</h2><p className="lead">{h.green.lead}</p></div><Clip3D {...R3D.cubo} label={t.r3d.cubo}/></div>
<div className="gpil">{h.green.items.map(([a,b],i)=><Fig key={a} id={PX.green[i]} to={href(lang,['/servizi/materiali-innovativi','/servizi/progettazione-impianti','/servizi/sanificazione-aria','/servizi/consulenza-cantiere'][i])} label={a}><h3><Leaf/>{a}</h3><p>{b}</p></Fig>)}</div></div></section>
<section><div className="w"><span className="eyebrow">{h.s1.eyebrow}</span><h2>{h.s1.h}</h2><p className="lead lit">{h.s1.lead}</p></div></section>
<Pin t={t} lang={lang} imgs={PX.pin}/>
<Strip t={t} lang={lang} imgs={PX.strip} sv={STRIP_SV} label={h.strip}/>
<div className="mq" aria-hidden="true"><span>{h.mq.repeat(4)}</span><span>{h.mq.repeat(4)}</span></div>
<section className="soft"><div className="w grid2"><div><span className="eyebrow">{h.name.eyebrow}</span><h2>{h.name.h}</h2><div className="leads">{h.name.lead.map(x=><p className="lead" key={x}>{x}</p>)}</div><Link className="more" href={href(lang,'/chi-siamo')}>{h.name.link}</Link></div><Concept labels={h.concept} aria={h.conceptAria}/></div></section>
<section><div className="w"><span className="eyebrow">{h.steps.eyebrow}</span><h2>{h.steps.h}</h2><div className="steps pics">{h.steps.items.map(([a,b],i)=><div key={a}><Fig id={PX.steps[i]} to={href(lang,'/servizi/consulenza-cantiere')} label={a}/><h3>{a}</h3><p>{b}</p></div>)}</div>
{/* il metodo è un cerchio: l'accompagnamento riporta all'ascolto del progetto successivo */}
<div className="sloop" aria-hidden="true"><svg viewBox="0 0 1000 70" preserveAspectRatio="none"><path d="M880 4 V34 Q880 58 856 58 H144 Q120 58 120 34 V10" pathLength="1"/><path className="ah" d="M110 22 L120 6 L130 22" pathLength="1"/></svg><span>{h.steps.loop}</span></div></div></section>
<section className="soft"><div className="w feat"><div><span className="eyebrow">{h.real.eyebrow}</span><h2>{h.real.h}</h2><p className="lead">{h.real.lead}</p><Link className="more" href={href(lang,'/progetti')}>{h.real.link}</Link><Certs c={t.certs} compact/></div>
<figure><Photo id="accumulo" alt={t.prog.real.items[1].alt} to={href(lang,'/progetti')}/><figcaption>{t.prog.real.items[1].t}</figcaption></figure></div></section>
<section className="band"><HeroVideo {...VID.band} t={t.video} lazy/><div className="w"><span className="eyebrow light">{h.band.eyebrow}</span><h2>{h.band.h}</h2><p>{h.band.p}</p><Link className="btn" href={href(lang,'/servizi/sicurezza-rspp')}>{h.band.btn}</Link></div></section>
<Slides items={h.why.items} imgs={PX.why} eyebrow={h.why.eyebrow} h={h.why.h} sl={t.sl}/>
<Cta t={t} lang={lang}/></>)}
