import {Hero,Photo,Cta,List,Fig,More} from '../../../../components/ui'
import HeroVideo from '../../../../components/HeroVideo'
import {dict,meta} from '../../../../lib/i18n'
import {PX,VID,GVID} from '../../../../lib/site'
// Geotermia, pannelli solari e purificazione dell'aria (sistema UVCAT, Polycykle: dati da brochure, manuale e rapporti di prova)
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang).san;return meta(lang,'/servizi/sanificazione-aria',t.meta.title,t.meta.desc)}
export default async function Page({params}){const {lang}=await params;const t=dict(lang);const s=t.san
  return(<>
<Hero h={s.hero} t={t} lang={lang}><HeroVideo {...VID.sanificazione} t={t.video}/></Hero>
<section className="soft"><div className="w"><span className="eyebrow">{s.geo.eyebrow}</span><h2>{s.geo.h}</h2><p className="lead">{s.geo.lead}</p><div className="grid2">{s.geo.items.map(([a,b,alt],i)=><Fig key={a} id={PX.geo[i]}><h3>{a}</h3><p>{b}</p></Fig>)}</div></div></section>
{/* la geotermia spiegata in tre video (con audio: si caricano solo quando si preme play) */}
<section className="gvids"><div className="w"><span className="eyebrow">{s.gvid.eyebrow}</span><h2>{s.gvid.h}</h2><p className="small">{s.gvid.note}</p>
<div className="grid3">{GVID.map((v,i)=><figure key={v.src} className="gvid"><div className="gv"><video controls preload="none" playsInline poster={v.poster} src={v.src}/><span className="dur">{v.dur}</span></div><figcaption><h3>{s.gvid.items[i][0]}</h3><p>{s.gvid.items[i][1]}</p></figcaption></figure>)}</div></div></section>
<section><div className="w grid2 top"><div><span className="eyebrow">{s.s1.eyebrow}</span><h2>{s.s1.h}</h2><p className="lead">{s.s1.lead}</p>
<div className="tech">{s.s1.items.map(([a,b])=><div className="card" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></div>
<div><Photo id="/uvcat-ufficio.avif" alt={s.s1.alt} ratio="7/5"/>
{/* certificazione del sanificatore */}<div className="certline"><img src="/dispositivo-medico.svg" width="64" height="64" alt={s.s1.cert.alt} loading="lazy"/><p>{s.s1.cert.t}</p></div><div className="box" style={{marginTop:24}}><p>{s.s1.note}</p></div></div></div></section>
<section className="soft"><div className="w grid2 top"><div><span className="eyebrow">{s.vant.eyebrow}</span><h2>{s.vant.h}</h2></div><List items={s.vant.items}/></div></section>
<section><div className="w"><span className="eyebrow">{s.dove.eyebrow}</span><h2>{s.dove.h}</h2><div className="places">{s.dove.items.map((x,i)=><Fig key={x} id={PX.dove[i]} ratio="1/1"><p className="cap">{x}</p></Fig>)}</div></div></section>
<section><div className="w"><span className="eyebrow">{s.test.eyebrow}</span><h2>{s.test.h}</h2><div className="stats">{s.test.items.map(([n,p,src])=><div key={n}><b>{n}</b><p>{p}</p><small>{src}</small></div>)}</div></div></section>
<section className="soft"><div className="w"><span className="eyebrow">{s.mod.eyebrow}</span><h2>{s.mod.h}</h2><div className="models"><Photo id="/uvcat-torre.webp" alt={t.home.san.alt} eager/>{s.mod.items.map(m=><div className="card" key={m.t}><h3>{m.t}</h3><p>{m.s}</p><dl>{m.d.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>)}</div><p className="small">{s.mod.col}</p></div></section>
<More t={t} lang={lang} cur="/servizi/sanificazione-aria"/>
<Cta t={t} lang={lang} c={s.cta}/></>)}
