'use client'
import {useEffect} from 'react'
import {usePathname} from 'next/navigation'
// Dettagli ispirati ai migliori siti "tech" (Bright Biotech, Peptone, Integrated Bio), adattati a Matrix:
// 1. testo-manifesto che si "accende" parola per parola mentre si scorre;
// 2. puntini di avanzamento sul lato sinistro (Home, solo computer): una sezione = un punto, cliccabile;
// 3. il cerchio del metodo che si disegna quando entra nello schermo.
export default function Extra(){
  const path=usePathname()
  useEffect(()=>{
    const offs=[],still=window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // striscia di immagini: copia degli elementi per un ciclo continuo (le copie sono nascoste ai lettori di schermo)
    document.querySelectorAll('.strip-track:not([data-cl])').forEach(tr=>{tr.dataset.cl='1';[...tr.children].forEach(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');k.tabIndex=-1;tr.appendChild(k)})})
    // 0. le immagini caricate in ritardo compaiono con una dissolvenza (niente "salti")
    document.documentElement.classList.add('js')
    const imgs=[...document.querySelectorAll('img[loading="lazy"]:not(.ld)')]
    imgs.forEach(im=>{if(im.complete&&im.naturalWidth)im.classList.add('ld');else{const f=()=>im.classList.add('ld');im.addEventListener('load',f,{once:true});im.addEventListener('error',f,{once:true})}})
    // 1. testo che si accende
    const lits=[...document.querySelectorAll('.lit:not([data-lit])')]
    lits.forEach(p=>{p.dataset.lit='1';const ws=[];const fr=document.createDocumentFragment()
      p.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(t));return}const s=document.createElement('span');s.textContent=t;ws.push(s);fr.appendChild(s)})
      p.textContent='';p.appendChild(fr);p.classList.add('lit-on')
      if(still){ws.forEach(s=>s.classList.add('on'));return}
      let raf=0;const upd=()=>{raf=0;const r=p.getBoundingClientRect(),vh=window.innerHeight
        const k=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));const n=Math.round(k*ws.length)
        ws.forEach((s,i)=>s.classList.toggle('on',i<n))}
      const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};window.addEventListener('scroll',on,{passive:true});upd()
      offs.push(()=>{window.removeEventListener('scroll',on);cancelAnimationFrame(raf)})})
    // 2. puntini di avanzamento (solo Home, schermi grandi con mouse)
    const main=document.querySelector('main')
    if(main&&document.querySelector('.chap')&&window.matchMedia('(min-width:1100px) and (pointer:fine)').matches){
      const secs=[...main.children].filter(el=>el.matches('section,.hero')&&el.offsetHeight>200)
      const nav=document.createElement('nav');nav.className='sdots';nav.setAttribute('aria-hidden','true')
      const dots=secs.map((s,i)=>{const b=document.createElement('button');b.type='button';b.tabIndex=-1
        b.onclick=()=>window.scrollTo({top:s.getBoundingClientRect().top+window.scrollY-(i?90:0),behavior:still?'auto':'smooth'});nav.appendChild(b);return b})
      document.body.appendChild(nav)
      let raf=0;const upd=()=>{raf=0;const mid=window.innerHeight*.45;let cur=0
        secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<mid)cur=i})
        dots.forEach((d,i)=>d.classList.toggle('on',i===cur));nav.classList.toggle('dark',!!secs[cur].matches('.hero,.chap,.band,.cta,.pin,.green.dark'))}
      const on=()=>{if(!raf)raf=requestAnimationFrame(upd)};window.addEventListener('scroll',on,{passive:true});upd()
      offs.push(()=>{window.removeEventListener('scroll',on);cancelAnimationFrame(raf);nav.remove()})}
    // 3. il cerchio del metodo si disegna
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');io.unobserve(e.target)}}),{threshold:.5})
    document.querySelectorAll('.sloop').forEach(el=>still?el.classList.add('go'):io.observe(el));offs.push(()=>io.disconnect())
    return()=>offs.forEach(f=>f())
  },[path])
  return null}
