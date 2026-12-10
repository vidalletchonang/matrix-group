'use client'
import {useEffect,useRef,useState} from 'react'
// Video di sfondo leggero: prima si vede il poster, il video parte solo a pagina caricata.
// Accetta un solo video (src) oppure una sequenza (clips) riprodotta in ciclo. Ogni elemento della sequenza è:
//  - una clip video {src, srcSm (versione leggera per schermi piccoli), end (secondi: taglia la clip)}
//  - oppure una foto {img, imgSm, dur (secondi), label}: compare in dissolvenza con un lento zoom, poi riparte il video.
// Non si carica con "riduci movimento" o "risparmio dati"; si ferma fuori schermo e a scheda nascosta.
export default function HeroVideo({src,srcSm,clips,poster,t}){
  const list=clips||[{src,srcSm}]
  const v=useRef(null),user=useRef(false),idx=useRef(0),tm=useRef(null),run=useRef(()=>{})
  const [on,setOn]=useState(false),[shot,setShot]=useState(-1)
  const small=()=>window.innerWidth<900
  const key=list.map(c=>c.src||c.img).join('|')
  useEffect(()=>{const el=v.current;if(!el)return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData)user.current=true
    let visible=true
    const vid=c=>c.srcSm&&small()?c.srcSm:c.src
    const clear=()=>{if(tm.current){clearTimeout(tm.current);tm.current=null}}
    // mostra l'elemento i della sequenza
    const show=i=>{idx.current=i;clear();const c=list[i]
      if(c.img){el.pause();setShot(i);setOn(true);tm.current=setTimeout(next,(c.dur||5)*1000);return}
      if(el.getAttribute('src')!==vid(c))el.src=vid(c)
      el.play().then(()=>setShot(-1)).catch(()=>{})}
    const next=()=>{if(list.length<2){el.currentTime=0;el.play().catch(()=>{});return}show((idx.current+1)%list.length)}
    const sync=()=>{if(!list[idx.current].img)setOn(!el.paused)}
    const cap=()=>{const e=list[idx.current].end;if(e&&el.currentTime>=e)next()}
    el.addEventListener('play',sync);el.addEventListener('pause',sync);el.addEventListener('ended',next);el.addEventListener('timeupdate',cap)
    const go=()=>{if(user.current||!visible||document.hidden)return;show(idx.current)}
    const stop=()=>{clear();el.pause();if(list[idx.current].img)setOn(false)}
    run.current={go,stop}
    const start=()=>('requestIdleCallback' in window?requestIdleCallback(go,{timeout:2500}):setTimeout(go,800))
    if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true})
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)go();else stop()})
    io.observe(el)
    const vis=()=>{if(document.hidden)stop();else go()}
    document.addEventListener('visibilitychange',vis)
    return()=>{clear();io.disconnect();document.removeEventListener('visibilitychange',vis);el.removeEventListener('play',sync);el.removeEventListener('pause',sync);el.removeEventListener('ended',next);el.removeEventListener('timeupdate',cap)}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[key])
  function toggle(){if(on){user.current=true;run.current.stop();setOn(false)}else{user.current=false;run.current.go()}}
  const photos=list.map((c,i)=>[c,i]).filter(([c])=>c.img)
  return(<>
    <video ref={v} className="bg" poster={poster} muted playsInline preload="none" aria-hidden="true"/>
    {photos.map(([c,i])=><figure key={c.img} className={`bg hv-shot${shot===i?' on':''}`} aria-hidden="true">
      <img src={c.img} srcSet={c.imgSm?`${c.imgSm} 720w, ${c.img} 1600w`:undefined} sizes="100vw" alt="" loading="lazy" decoding="async"/>
      {c.label&&<figcaption>{c.label}</figcaption>}</figure>)}
    <button className="play" onClick={toggle} aria-label={on?t.pauseL:t.playL}><b>{on?'❚❚':'▶'}</b>{on?t.pause:t.play}</button>
  </>)}
