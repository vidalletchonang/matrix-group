'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect,useRef,useState} from 'react'
const LANGS=['it','en','fr','de','es']
const NAMES={it:'Italiano',en:'English',fr:'Français',de:'Deutsch',es:'Español'}
const hr=(l,p)=>l==='it'?p:`/${l}${p==='/'?'':p}`
// sv: sottomenu dei servizi [[percorso,etichetta,descrizione breve]]; tag: frase della firma nel pannello
export default function Nav({t,lang,sv=[],tag,ct}){
  const path=usePathname()||'/'
  const [open,setOpen]=useState(false)
  const [dd,setDd]=useState(false)
  // shut: dopo aver scelto un servizio il pannello si chiude subito e si riapre solo ripassando sulla voce Servizi
  const [shut,setShut]=useState(false)
  const pick=()=>{setDd(false);setShut(true);if(document.activeElement)document.activeElement.blur()}
  const ddRef=useRef(null)
  // dopo il cambio di pagina, se il puntatore è ancora sulla voce Servizi il pannello resta chiuso
  useEffect(()=>{setOpen(false);setDd(false);const r=requestAnimationFrame(()=>{if(ddRef.current?.matches(':hover'))setShut(true)});return()=>cancelAnimationFrame(r)},[path])
  useEffect(()=>{
    const h=document.documentElement;h.classList.toggle('mopen',open)
    if(!open)return
    const hd=document.querySelector('header');if(hd)h.style.setProperty('--mt',Math.max(0,hd.getBoundingClientRect().bottom)+'px')
    if(/^\/servizi/.test(base))setDd(true)
    const k=e=>{if(e.key==='Escape')setOpen(false)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)
  },[open])
  // percorso senza prefisso di lingua
  const m=path.match(/^\/(it|en|fr|de|es)(?=\/|$)/)
  const base=m?(path.slice(m[0].length)||'/'):path
  const PG=[['/',t.home],['/chi-siamo',t.chi],['/servizi',t.servizi],['/progetti',t.progetti],['/faq',t.faq],['/contatti',t.contatti]]
  const on=p=>p==='/'?base==='/':base.startsWith(p)
  return(<>
    <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open?t.close:t.open} onClick={()=>setOpen(!open)}><span/><span/><span/></button>
    <nav id="menu" className={open?'open':''} data-lenis-prevent="">
      <div className="links">{PG.map(([p,l],n)=>p==='/servizi'&&sv.length?
        <div key={p} ref={ddRef} className={`dd${dd?' show':''}${shut?' shut':''}`} onMouseLeave={()=>setDd(false)} onKeyDown={e=>{if(e.key==='Escape')setDd(false)}}>
          <Link href={hr(lang,p)} onClick={pick} onMouseEnter={()=>setShut(false)} className={on(p)?'on':''} aria-current={base===p?'page':undefined}><span className="mi" aria-hidden="true">{String(n+1).padStart(2,'0')}</span>{l}</Link>
          <button type="button" className="ddb" aria-expanded={dd} aria-controls="sv-menu" aria-label={l} onMouseEnter={()=>setShut(false)} onClick={()=>{setShut(false);setDd(!dd)}}><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg></button>
          <div className="ddm" id="sv-menu"><div className="ddl">{sv.map(([q,s,d],i)=><Link key={q} href={hr(lang,q)} onClick={pick} className={'ddi'+(base===q?' on':'')} aria-current={base===q?'page':undefined} style={{'--i':i}}><span className="ddn" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span className="ddt"><b>{s}</b>{d&&<small>{d}</small>}</span><i aria-hidden="true">→</i></Link>)}</div>
            <div className="ddc"><span className="ddk">Matrix Group</span>{tag&&<p>{tag}</p>}<Link className="all" href={hr(lang,p)} onClick={pick}>{t.all} →</Link></div></div>
        </div>
        :<Link key={p} href={hr(lang,p)} className={on(p)?'on':''} aria-current={on(p)?'page':undefined}><span className="mi" aria-hidden="true">{String(n+1).padStart(2,'0')}</span>{l}</Link>)}</div>
      <div className="langs" role="group" aria-label={t.lang}>{LANGS.map(l=><Link key={l} href={hr(l,base)} hrefLang={l} lang={l} title={NAMES[l]} className={l===lang?'cur':''} aria-current={l===lang?'true':undefined}>{l.toUpperCase()}</Link>)}</div>
      <Link className="btn s" href={hr(lang,'/contatti')+'?r=preventivo#modulo'}>{t.cta}</Link>
      {ct&&<div className="mfoot">{tag&&<p>{tag}</p>}<div className="mct"><a href={ct.tel}>{ct.call}</a><a href={ct.wa} target="_blank" rel="noopener">WhatsApp</a><a href={ct.mail}>Email</a></div></div>}
    </nav>
  </>)}
