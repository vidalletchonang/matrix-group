'use client'
import {useEffect} from 'react'
import Lenis from 'lenis'
// Dettagli "premium" solo su computer con mouse (non su telefoni, non con "riduci movimento"):
// - scorrimento morbido della pagina (Lenis, sullo scorrimento nativo: i link interni continuano a funzionare);
// - un anello che segue il puntatore e si allarga su link, pulsanti e immagini;
// - pulsanti "magnetici" che si avvicinano leggermente al puntatore.
export default function Premium(){
  useEffect(()=>{
    if(!window.matchMedia('(pointer:fine)').matches||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const offs=[]
    // scorrimento morbido
    const lenis=new Lenis({lerp:.11,wheelMultiplier:1,anchors:{offset:-110}})
    let raf=requestAnimationFrame(function loop(t){lenis.raf(t);raf=requestAnimationFrame(loop)})
    offs.push(()=>{cancelAnimationFrame(raf);lenis.destroy()})
    // anello che segue il puntatore
    const ring=document.createElement('div');ring.className='cur';ring.setAttribute('aria-hidden','true');document.body.appendChild(ring)
    let x=-100,y=-100,rx=-100,ry=-100,on=false,cr=0
    const move=e=>{x=e.clientX;y=e.clientY;if(!on){on=true;rx=x;ry=y;ring.classList.add('on')}
      const t=e.target.closest?.('a,button,summary,label,[role=button]'),im=e.target.closest?.('.fig,.gal article,.pcard,.c3d,.img')
      ring.classList.toggle('big',!!t);ring.classList.toggle('view',!t&&!!im)}
    const leave=()=>{on=false;ring.classList.remove('on')}
    const tick=()=>{rx+=(x-rx)*.2;ry+=(y-ry)*.2;ring.style.transform=`translate3d(${rx}px,${ry}px,0)`;cr=requestAnimationFrame(tick)};tick()
    window.addEventListener('mousemove',move,{passive:true});document.addEventListener('mouseleave',leave)
    offs.push(()=>{cancelAnimationFrame(cr);window.removeEventListener('mousemove',move);document.removeEventListener('mouseleave',leave);ring.remove()})
    // pulsanti magnetici
    const mm=e=>{const b=e.currentTarget,r=b.getBoundingClientRect();b.style.translate=`${((e.clientX-r.left)/r.width-.5)*10}px ${((e.clientY-r.top)/r.height-.5)*8}px`}
    const ml=e=>{e.currentTarget.style.translate=''}
    const btns=[...document.querySelectorAll('.btn')];btns.forEach(b=>{b.addEventListener('mousemove',mm);b.addEventListener('mouseleave',ml)})
    offs.push(()=>btns.forEach(b=>{b.removeEventListener('mousemove',mm);b.removeEventListener('mouseleave',ml)}))
    return()=>offs.forEach(f=>f())
  },[])
  return null}
