'use client'
import {useEffect,useRef} from 'react'
// Video verticale di un cantiere: si carica e parte solo quando entra nello schermo, si ferma quando esce.
// Telefoni: versione leggera. Con "riduci movimento" o risparmio dati resta l'immagine.
export default function Reel({src,srcSm,poster,label}){
  const v=useRef(null)
  useEffect(()=>{const el=v.current;if(!el)return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)return
    const px=el.clientWidth*Math.min(window.devicePixelRatio||1,2)
    const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!el.src){el.src=px<=560?srcSm:src}el.play().catch(()=>{})}else el.pause()},{rootMargin:'200px'})
    io.observe(el);return()=>io.disconnect()},[src,srcSm])
  return(<figure className="reel"><video ref={v} poster={poster} muted loop playsInline preload="none" aria-hidden="true"/>{label&&<figcaption><i aria-hidden="true"/>{label}</figcaption>}</figure>)}
