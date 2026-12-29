'use client'
import {useEffect,useRef,useState} from 'react'
import Link from 'next/link'
// Video di sfondo leggero: prima si vede il poster, il video parte solo a pagina caricata.
// Accetta un solo video (src) oppure una sequenza (clips) in ciclo, montata come un breve film:
//  - clip video {src, srcSm (versione leggera per schermi piccoli), start (secondo di partenza), dur (secondi mostrati)}
//  - foto {img, imgSm, dur, label}: compare in dissolvenza con un lento zoom
// Tra un elemento e l'altro c'è una dissolvenza incrociata: due lettori video si alternano e il prossimo
// spezzone viene caricato in anticipo, così non si vedono mai schermi neri.
// Non si carica con "riduci movimento" o "risparmio dati"; si ferma fuori schermo e a scheda nascosta.
// Il poster è una vera immagine con più misure (WebP): il telefono scarica la versione piccola, il computer quella nitida.
// chapters: [{label, href}] uno per spezzone: sotto il video compaiono i capitoli (il servizio mostrato si illumina, con barra di avanzamento)
// lazy: per i video più in basso nella pagina (il poster si carica solo quando ci si avvicina)
const pexW=(u,w)=>u.replace(/([?&])w=\d+/,'$1w='+w)+(u.includes('fm=')?'':'&fm=webp')
const posterSet=u=>u&&u.includes('images.pexels.com')?{src:pexW(u,1280),srcSet:[640,960,1280,1920].map(w=>pexW(u,w)+' '+w+'w').join(', ')}:{src:u}
export default function HeroVideo({src,srcSm,srcLg,clips,poster,t,lazy,chapters}){
  const list=clips||[{src,srcSm,srcLg}]
  const seq=list.length>1
  const a=useRef(null),b=useRef(null),user=useRef(false),run=useRef({})
  const [on,setOn]=useState(false),[shot,setShot]=useState(-1),[front,setFront]=useState(0),[ci,setCi]=useState(-1)
  const key=list.map(c=>c.src||c.img).join('|')
  useEffect(()=>{const E=[a.current,b.current].filter(Boolean);if(!E.length)return
    const cn=navigator.connection
    // connessione lenta o risparmio dati: resta l'immagine (il video si può sempre avviare col pulsante)
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||cn?.saveData||/(^|-)2g|3g/.test(cn?.effectiveType||''))user.current=true
    // misura del video in base ai pixel reali dello schermo: nitido sugli schermi grandi, leggero sui telefoni
    // telefoni: versione leggera; dai portatili in su sempre la Full HD, così il video resta nitido
    const px=()=>window.innerWidth*Math.min(window.devicePixelRatio||1,2),url=c=>c.srcSm&&window.innerWidth<=700?c.srcSm:c.srcLg&&px()>1000?c.srcLg:c.src
    let visible=true,idx=0,cur=0,tm=null,tm2=null,going=false
    const clear=()=>{clearTimeout(tm);clearTimeout(tm2);tm=tm2=null}
    const load=(el,c)=>{if(!c||c.img||!el)return;if(el.getAttribute('src')!==url(c)){el.src=url(c);el.preload='auto'}
      const s=c.start||0;if(Math.abs(el.currentTime-s)>0.3){try{el.currentTime=s}catch{}}}
    const nextOf=i=>(i+1)%list.length
    // prepara nel lettore nascosto il prossimo spezzone video
    const prep=i=>{let j=nextOf(i);while(list[j].img&&j!==i)j=nextOf(j);if(!list[j].img&&E[1])load(E[1-cur],list[j])}
    const show=i=>{idx=i;clear();const c=list[i];setCi(i)
      if(c.img){setShot(i);setOn(true);tm=setTimeout(()=>{E.forEach(e=>e.pause())},1000);prep(i);tm2=setTimeout(()=>show(nextOf(i)),(c.dur||3)*1000);return}
      const el=seq&&E[1]?E[1-cur]:E[0]
      load(el,c)
      el.play().then(()=>{if(idx!==i)return
        cur=E.indexOf(el);setFront(cur);setShot(-1);setOn(true)
        tm=setTimeout(()=>{E.forEach(e=>{if(e!==el)e.pause()});prep(i)},900)
        if(seq)tm2=setTimeout(()=>show(nextOf(i)),(c.dur||4)*1000)
      }).catch(()=>{})}
    const go=()=>{if(user.current||!visible||document.hidden||going)return;going=true;show(idx)}
    const stop=()=>{going=false;clear();E.forEach(e=>e.pause());setOn(false);setCi(-1)}
    run.current={go,stop}
    if(!seq)E[0].addEventListener('ended',()=>{E[0].currentTime=0;E[0].play().catch(()=>{})})
    const start=()=>('requestIdleCallback' in window?requestIdleCallback(go,{timeout:2500}):setTimeout(go,800))
    if(document.readyState==='complete')start();else window.addEventListener('load',start,{once:true})
    const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)go();else stop()})
    io.observe(E[0])
    const vis=()=>{if(document.hidden)stop();else go()}
    document.addEventListener('visibilitychange',vis)
    return()=>{clear();io.disconnect();document.removeEventListener('visibilitychange',vis)}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[key])
  function toggle(){if(on){user.current=true;run.current.stop()}else{user.current=false;run.current.go()}}
  const photos=list.map((c,i)=>[c,i]).filter(([c])=>c.img)
  return(<>
    {poster&&<img className="bg hv-poster" {...posterSet(poster)} sizes="100vw" alt="" aria-hidden="true" decoding="async" {...(lazy?{loading:'lazy'}:{fetchPriority:'high'})}/>}
    <video ref={a} className={`bg hv${front===0&&on?' on':''}`} muted playsInline preload="none" aria-hidden="true"/>
    {seq&&<video ref={b} className={`bg hv${front===1&&on?' on':''}`} muted playsInline preload="none" aria-hidden="true"/>}
    {photos.map(([c,i])=><figure key={c.img} className={`bg hv-shot${shot===i?' on':''}`} aria-hidden="true">
      <img src={c.img} srcSet={c.imgSm?`${c.imgSm} 720w, ${c.img} 1600w`:undefined} sizes="100vw" alt="" loading="lazy" decoding="async"/>
      {c.label&&<figcaption>{c.label}</figcaption>}</figure>)}
    {chapters&&<ol className={'hv-ch'+(ci>=0?' run':'')}>{chapters.map((c,i)=><li key={c.href} className={i===ci?'on':''} style={{'--d':(list[i]?.dur||4)+'s'}}><Link href={c.href}><i aria-hidden="true"/><span>{c.label}</span></Link></li>)}</ol>}
    <button className="play" onClick={toggle} aria-label={on?t.pauseL:t.playL}><b>{on?'❚❚':'▶'}</b>{on?t.pause:t.play}</button>
  </>)}
