'use client'
import Link from 'next/link'
import {useEffect,useState} from 'react'
// Modulo contatti / richiesta di preventivo.
// Con l'indirizzo /contatti?r=preventivo#modulo (bottoni "Richiedi un preventivo") si apre già su "Preventivo".
export default function ContactForm({t,q,services,privacyHref}){
  const [s,setS]=useState('idle'),[kind,setKind]=useState(q.kinds[1])
  useEffect(()=>{if(new URLSearchParams(location.search).get('r')==='preventivo')setKind(q.kinds[0])},[q])
  const quote=kind===q.kinds[0]
  async function send(e){e.preventDefault();setS('sending')
    const d=Object.fromEntries(new FormData(e.target));d.quote=quote?'1':''
    try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(d)});setS(r.ok?'ok':'err')}catch{setS('err')}}
  if(s==='ok')return <p className="note">{t.ok}</p>
  return(<form onSubmit={send}>
    <input name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp"/>
    <fieldset className="seg"><legend>{q.kind}</legend>{q.kinds.map(k=><label key={k} className={kind===k?'on':''}><input type="radio" name="kind" value={k} checked={kind===k} onChange={()=>setKind(k)}/>{k}</label>)}</fieldset>
    <input name="name" required placeholder={t.name} aria-label={t.name} autoComplete="name"/>
    <input name="email" type="email" required placeholder={t.email} aria-label={t.email} autoComplete="email"/>
    <input name="phone" type="tel" placeholder={t.phone} aria-label={t.phone} autoComplete="tel"/>
    <select name="service" aria-label={t.service}>{services.map(x=><option key={x}>{x}</option>)}</select>
    {quote&&<input name="place" placeholder={q.place} aria-label={q.place} autoComplete="address-level2"/>}
    <textarea name="message" rows="4" placeholder={t.message} aria-label={t.messageL}/>
    <label className="chk"><input type="checkbox" name="privacy" required/> <span>{t.privacy[0]}<Link href={privacyHref}>{t.privacy[1]}</Link>{t.privacy[2]}</span></label>
    <button className="btn" disabled={s==='sending'}>{s==='sending'?t.sending:(quote?q.btn:t.send)}</button>
    {s==='err'&&<p className="note">{t.err}</p>}
  </form>)}
