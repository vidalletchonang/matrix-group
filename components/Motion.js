'use client'
import {usePathname} from 'next/navigation'
import {useEffect} from 'react'
// Movimento leggero del sito (nessuna libreria):
// - gli elementi compaiono con una breve dissolvenza quando entrano nello schermo, a cascata tra fratelli;
// - la linea dei "4 passi" si riempie in sequenza;
// - l'intestazione diventa più compatta quando si scorre.
// Con "riduci movimento" attivo, o senza JavaScript, tutto resta visibile e fermo.
const SEL=['section h2','.fig','.places>*','section .lead','.svc','.gal article','.card','.steps>div','.vals>div','.feat figure','.certs li','.lst li','.faq details','.box','.grid2>.img','.grid2>div>.img','.dg','.ctbtns','form'].join(',')
export default function Motion(){
  const path=usePathname()
  useEffect(()=>{
    const head=document.querySelector('header')
    const prog=document.getElementById('sprog')
    const onScroll=()=>{head&&head.classList.toggle('scrolled',window.scrollY>40);if(prog){const h=document.documentElement.scrollHeight-window.innerHeight;prog.style.transform=`scaleX(${h>0?window.scrollY/h:0})`}}
    onScroll();window.addEventListener('scroll',onScroll,{passive:true})
    const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window),offs=[]
    // Card dei servizi fissate: ogni card sale sopra la precedente mentre si scorre
    const pin=still?null:document.getElementById('pin')
    if(pin){const cards=[...pin.querySelectorAll('.pcard')],bar=pin.querySelector('.pin-prog i'),tr=pin.querySelector('.pin-track'),n=cards.length
      pin.classList.add('live');let raf=0
      const draw=()=>{raf=0;const r=tr.getBoundingClientRect(),span=tr.offsetHeight-window.innerHeight,y=Math.min(Math.max(-r.top,0),span),p=span>0?y/span:0,f=p*(n-1)
        if(bar)bar.style.transform=`scaleX(${p})`
        cards.forEach((c,i)=>{const k=i?Math.min(Math.max(i-f,0),1):0;c.style.transform=`translate3d(0,${k*100}%,0)`;const img=c.querySelector('img');if(img)img.style.transform=`scale(${1.12-0.12*Math.min(Math.max(f-i+1,0),1)})`})}
      const on=()=>{if(!raf)raf=requestAnimationFrame(draw)}
      draw();window.addEventListener('scroll',on,{passive:true});window.addEventListener('resize',on);offs.push(()=>{window.removeEventListener('scroll',on);window.removeEventListener('resize',on)})}
    // Carosello dei valori: foto di sfondo in dissolvenza, cambio automatico ogni 7 secondi
    document.querySelectorAll('.qs').forEach(q=>{const S=[...q.querySelectorAll('.qs-s')],B=[...q.querySelectorAll('.qs-bg')],D=[...q.querySelectorAll('.qs-dot')];let i=0,tm=null
      const go=k=>{i=(k+S.length)%S.length;[S,B,D].forEach(L=>L.forEach((e,j)=>e.classList.toggle('on',j===i)));S.forEach((e,j)=>e.setAttribute('aria-hidden',j===i?'false':'true'))}
      const play=()=>{stop();if(still)return;tm=setInterval(()=>go(i+1),7000)},stop=()=>{if(tm)clearInterval(tm);tm=null}
      q.querySelector('.qs-prev').onclick=()=>{go(i-1);play()};q.querySelector('.qs-next').onclick=()=>{go(i+1);play()};D.forEach((d,j)=>d.onclick=()=>{go(j);play()})
      q.addEventListener('mouseenter',stop);q.addEventListener('mouseleave',()=>{if(!still)play()})
      if(still)return;const vo=new IntersectionObserver(([e])=>e.isIntersecting?play():stop());vo.observe(q);offs.push(()=>{vo.disconnect();stop()})})
    if(still)return()=>{offs.forEach(f=>f());window.removeEventListener('scroll',onScroll)}
    const els=[...document.querySelectorAll(SEL)].filter(el=>!el.closest('.hero,.pin,.qs'))
    const vh=window.innerHeight
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08})
    els.forEach(el=>{
      if(el.getBoundingClientRect().top<vh*.92)return // già visibile all'apertura: nessuna animazione
      const sib=[...el.parentElement.children].filter(c=>c.matches(SEL))
      const i=Math.min(sib.indexOf(el),5)
      el.style.setProperty('--d',`${i*70}ms`)
      el.classList.add('rv');io.observe(el)
    })
    const steps=document.querySelector('.steps')
    if(steps){steps.classList.add('draw');const so=new IntersectionObserver(([e])=>{if(e.isIntersecting){steps.classList.add('go');so.disconnect()}},{threshold:.35});so.observe(steps)}
    return()=>{io.disconnect();offs.forEach(f=>f());window.removeEventListener('scroll',onScroll)}
  },[path])
  return null
}
