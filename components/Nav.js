'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useEffect,useState} from 'react'
const LANGS=['it','en','fr','de','es']
const NAMES={it:'Italiano',en:'English',fr:'Français',de:'Deutsch',es:'Español'}
const hr=(l,p)=>l==='it'?p:`/${l}${p==='/'?'':p}`
// sv: sottomenu dei servizi [[percorso,etichetta,descrizione breve]]; tag: frase della firma nel pannello
export default function Nav({t,lang,sv=[],tag}){
  const path=usePathname()||'/'
  const [open,setOpen]=useState(false)
  const [dd,setDd]=useState(false)
  useEffect(()=>{setOpen(false);setDd(false)},[path])
  useEffect(()=>{document.documentElement.classList.toggle('mopen',open)},[open])
  // percorso senza prefisso di lingua
  const m=path.match(/^\/(it|en|fr|de|es)(?=\/|$)/)
  const base=m?(path.slice(m[0].length)||'/'):path
  const PG=[['/',t.home],['/chi-siamo',t.chi],['/servizi',t.servizi],['/progetti',t.progetti],['/faq',t.faq],['/contatti',t.contatti]]
  const on=p=>p==='/'?base==='/':base.startsWith(p)
  return(<>
    <button className="burger" aria-expanded={open} aria-controls="menu" aria-label={open?t.close:t.open} onClick={()=>setOpen(!open)}><span/><span/><span/></button>
    <nav id="menu" className={open?'open':''}>
      <div className="links">{PG.map(([p,l])=>p==='/servizi'&&sv.length?
        <div key={p} className={`dd${dd?' show':''}`} onMouseLeave={()=>setDd(false)} onKeyDown={e=>{if(e.key==='Escape')setDd(false)}}>
          <Link href={hr(lang,p)} className={on(p)?'on':''} aria-current={base===p?'page':undefined}>{l}</Link>
          <button type="button" className="ddb" aria-expanded={dd} aria-controls="sv-menu" aria-label={l} onClick={()=>setDd(!dd)}><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8"/></svg></button>
          <div className="ddm" id="sv-menu"><div className="ddl">{sv.map(([q,s,d],i)=><Link key={q} href={hr(lang,q)} className={'ddi'+(base===q?' on':'')} aria-current={base===q?'page':undefined} style={{'--i':i}}><span className="ddn" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><span className="ddt"><b>{s}</b>{d&&<small>{d}</small>}</span><i aria-hidden="true">→</i></Link>)}</div>
            <div className="ddc"><span className="ddk">Matrix Group</span>{tag&&<p>{tag}</p>}<Link className="all" href={hr(lang,p)}>{t.all} →</Link></div></div>
        </div>
        :<Link key={p} href={hr(lang,p)} className={on(p)?'on':''} aria-current={on(p)?'page':undefined}>{l}</Link>)}</div>
      <div className="langs" role="group" aria-label={t.lang}>{LANGS.map(l=><Link key={l} href={hr(l,base)} hrefLang={l} lang={l} title={NAMES[l]} className={l===lang?'cur':''} aria-current={l===lang?'true':undefined}>{l.toUpperCase()}</Link>)}</div>
      <Link className="btn s" href={hr(lang,'/contatti')+'?r=preventivo#modulo'}>{t.cta}</Link>
    </nav>
  </>)}
