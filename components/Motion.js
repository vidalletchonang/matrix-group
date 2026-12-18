'use client'
import {usePathname} from 'next/navigation'
import {useEffect} from 'react'
// Movimento leggero del sito (nessuna libreria):
// - gli elementi compaiono con una breve dissolvenza quando entrano nello schermo, a cascata tra fratelli;
// - la linea dei "4 passi" si riempie in sequenza;
// - l'intestazione diventa più compatta quando si scorre;
// - i titoli delle sezioni salgono parola per parola;
// - le foto si muovono leggermente al di sotto del loro riquadro (parallasse) mentre si scorre;
// - i numeri (elementi con data-count) contano fino al loro valore.
// Con "riduci movimento" attivo, o senza JavaScript, tutto resta visibile e fermo.
const SEL=['section h2','.fig','.places>*','section .lead','.svc','.gal article','.card','.steps>div','.vals>div','.feat figure','.certs li','.lst li','.faq details','.box','.grid2>.img','.grid2>div>.img','.dg','.ctbtns','form',
  // tutto il resto del sito: occhielli, testi, statistiche, etichette, blocchi, piè di pagina
  'section .eyebrow','section p','section h3','.stats>div','.chips>*','.ptags>*','.models>*','.info','.tech','.note','.ctb','.ctas','.more','.prose>*','.leads>*','.c3d','.img','footer .cols>div','footer .cp'].join(',')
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
    // solo l'elemento più esterno si anima (niente doppie animazioni dentro una card già animata)
    const all=new Set([...document.querySelectorAll(SEL)].filter(el=>!el.closest('.hero,.pin,.qs,.mq,.chap')&&!el.matches('.band>.img,.band>img')))
    const els=[...all].filter(el=>{let p=el.parentElement;while(p){if(all.has(p))return false;p=p.parentElement}return true})
    const vh=window.innerHeight
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08})
    els.forEach(el=>{
      if(el.getBoundingClientRect().top<vh*.92)return // già visibile all'apertura: nessuna animazione
      const sib=[...el.parentElement.children].filter(c=>c.matches(SEL))
      const i=Math.min(sib.indexOf(el),5)
      el.style.setProperty('--d',`${i*70}ms`)
      el.classList.add('rv');io.observe(el)
    })
    // titoli: ogni parola sale da sotto una maschera, a cascata
    els.filter(el=>el.matches('section h2')&&el.classList.contains('rv')&&!el.dataset.split).forEach(h=>{let n=0
      const walk=node=>[...node.childNodes].forEach(c=>{if(c.nodeType===3){const parts=c.textContent.split(/(\s+)/);const fr=document.createDocumentFragment()
        parts.forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(t));return}const o=document.createElement('span');o.className='wd';const i=document.createElement('span');i.textContent=t;i.style.setProperty('--i',n++);o.appendChild(i);fr.appendChild(o)})
        c.replaceWith(fr)}else if(c.nodeType===1&&!c.classList.contains('wd'))walk(c)})
      walk(h);h.dataset.split='1';h.classList.add('split')
      // come nei titoli editoriali: l'ultima parte del titolo in corsivo colorato
      if(!h.querySelector('em')){const ws=[...h.querySelectorAll('.wd')];const k=Math.max(1,Math.floor(ws.length*.5));ws.slice(k).forEach(w=>w.classList.add('it'))}})
    // parallasse leggera sulle foto (solo quelle visibili, un calcolo per fotogramma)
    const par=[...document.querySelectorAll('.fig .img img,.grid2 .img img,.feat figure img,.band>.img img,.band>img,.c3d video')].filter(i=>!i.closest('.hero,.pin,.qs'))
    let praf=0;const pdraw=()=>{praf=0;const h=window.innerHeight;par.forEach(i=>{const r=i.parentElement.getBoundingClientRect();if(r.bottom<-50||r.top>h+50)return;const k=((r.top+r.height/2)-h/2)/h;i.style.translate=`0 ${(k*-26).toFixed(1)}px`})}
    const pon=()=>{if(!praf)praf=requestAnimationFrame(pdraw)}
    if(par.length){par.forEach(i=>i.classList.add('px'));pdraw();window.addEventListener('scroll',pon,{passive:true});offs.push(()=>window.removeEventListener('scroll',pon))}
    // numeri che contano
    const cnt=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cnt.unobserve(e.target);const el=e.target,to=+el.dataset.count,t0=performance.now()
      const st=t=>{const k=Math.min((t-t0)/1400,1),v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v.toLocaleString();if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}),{threshold:.6})
    document.querySelectorAll('[data-count]').forEach(el=>cnt.observe(el));offs.push(()=>cnt.disconnect())
    // titolo d'apertura di ogni pagina: le parole salgono una dopo l'altra (dopo il sipario, se c'è)
    document.querySelectorAll('.hero h1:not([data-split])').forEach(h=>{let n=0
      const walk=node=>[...node.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(t));return}const o=document.createElement('span');o.className='wd';const i=document.createElement('span');i.textContent=t;i.style.setProperty('--i',n++);o.appendChild(i);fr.appendChild(o)});c.replaceWith(fr)}else if(c.nodeType===1)walk(c)})
      walk(h);h.dataset.split='1';h.classList.add('split')
      const go=()=>{if(document.documentElement.hasAttribute('data-sipario')){setTimeout(go,120);return}requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('on')))};go()})
    // statistiche: il numero conta fino al suo valore (es. 99,9%)
    document.querySelectorAll('.stats b').forEach(b=>{const m=b.textContent.match(/^(\D*)([\d.,]+)(.*)$/);if(!m)return;const raw=m[2],dec=(raw.split(/[.,]/)[1]||'').length*(/[.,]\d+$/.test(raw)?1:0),sep=raw.includes(',')?',':'.',to=parseFloat(raw.replace(/\.(?=\d{3}\b)/g,'').replace(',','.'));if(isNaN(to))return
      const fmt=v=>m[1]+(dec?v.toFixed(dec).replace('.',sep):Math.round(v).toString())+m[3];b.textContent=fmt(0)
      const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();const t0=performance.now();const st=t=>{const k=Math.min((t-t0)/1600,1);b.textContent=fmt(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st);else b.textContent=m[1]+raw+m[3]};requestAnimationFrame(st)},{threshold:.5});o.observe(b);offs.push(()=>o.disconnect())})
    // passaggio tra le pagine: il contenuto entra con una breve dissolvenza
    const mn=document.getElementById('main');if(mn){mn.classList.remove('pg-in');void mn.offsetWidth;mn.classList.add('pg-in')}
    const steps=document.querySelector('.steps')
    if(steps){steps.classList.add('draw');const so=new IntersectionObserver(([e])=>{if(e.isIntersecting){steps.classList.add('go');so.disconnect()}},{threshold:.35});so.observe(steps)}
    return()=>{io.disconnect();offs.forEach(f=>f());window.removeEventListener('scroll',onScroll)}
  },[path])
  return null
}
