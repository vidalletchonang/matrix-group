'use client'
import {useEffect,useState} from 'react'
// Contatto sempre a portata di mano: un pulsante fisso che si apre su Chiama, WhatsApp e Preventivo.
// Pulsa ogni tanto per farsi notare; dopo qualche secondo compare (una volta per visita) un fumetto d'invito.
export default function Dock({label,close,hi,children}){
  const [op,setOp]=useState(false),[tip,setTip]=useState(false)
  useEffect(()=>{let seen=false;try{seen=sessionStorage.getItem('mg-hi')==='1'}catch{}
    if(seen)return
    const a=setTimeout(()=>setTip(true),9000),b=setTimeout(()=>setTip(false),19000)
    return()=>{clearTimeout(a);clearTimeout(b)}},[])
  useEffect(()=>{if(op||!tip){if(op)setTip(false)}if(op||tip){try{sessionStorage.setItem('mg-hi','1')}catch{}}},[op,tip])
  useEffect(()=>{if(!op)return;const k=e=>{if(e.key==='Escape')setOp(false)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[op])
  return(<div className={'dock'+(op?' op':'')}>
    <div className="dk-items" id="dk-items" onClick={()=>setOp(false)}>{children}</div>
    {tip&&!op&&<p className="dk-hi" role="status"><button onClick={()=>setOp(true)}>{hi}</button><button className="dk-x" onClick={()=>setTip(false)} aria-label={close}>×</button></p>}
    <button className="dk-b" aria-expanded={op} aria-controls="dk-items" aria-label={op?close:label} onClick={()=>setOp(!op)}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="dk-c"><path d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="currentColor"/><circle cx="8" cy="11.5" r="1.3" fill="#FFC72C"/><circle cx="12" cy="11.5" r="1.3" fill="#FFC72C"/><circle cx="16" cy="11.5" r="1.3" fill="#FFC72C"/></svg>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="dk-z"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/></svg>
    </button>
  </div>)}
