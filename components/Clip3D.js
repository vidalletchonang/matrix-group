'use client'
import {useEffect,useRef} from 'react'
// Breve rendering 3D realizzato per Matrix (senza audio, in ciclo).
// Si carica solo quando arriva sullo schermo, si ferma quando esce; con "riduci movimento" o "risparmio dati" resta l'immagine fissa.
export default function Clip3D({src,srcSm,poster,label}){
  const v=useRef(null)
  useEffect(()=>{const el=v.current;if(!el)return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return
    const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!el.getAttribute('src'))el.src=srcSm&&window.innerWidth*Math.min(window.devicePixelRatio||1,2)<=800?srcSm:src;el.play().catch(()=>{})}else el.pause()},{rootMargin:'120px 0px'})
    io.observe(el);return()=>io.disconnect()},[src,srcSm])
  return(<figure className="c3d"><video ref={v} poster={poster} muted loop playsInline preload="none" aria-hidden="true"/><span className="b3d" aria-hidden="true">3D</span>{label&&<figcaption>{label}</figcaption>}</figure>)}
