'use client'
import {useEffect} from 'react'
// Animazioni "tecnologiche" della firma visiva Matrix (leggere, senza librerie):
// 1. rete di punti luminosi collegati sopra la foto/video d'apertura (la "connessione" tra competenze), reagisce al puntatore;
// 2. sfera 3D di punti verdi che ruota nel piè di pagina (la visione Green, una rete unica);
// 3. card e immagini che si inclinano in 3D seguendo il puntatore (solo computer);
// 4. occhielli che si "decodificano" come su uno schermo quando compaiono.
// Tutto si ferma fuori schermo e a scheda nascosta; con "riduci movimento" non parte nulla.
export default function Tech(){
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const offs=[],fine=window.matchMedia('(pointer:fine)').matches,DPR=Math.min(window.devicePixelRatio||1,2)
    const loop=(el,draw)=>{let raf=0,vis=false;const io=new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(f)});io.observe(el)
      const f=t=>{raf=0;if(!vis||document.hidden)return;draw(t);raf=requestAnimationFrame(f)}
      const vc=()=>{if(!document.hidden&&vis&&!raf)raf=requestAnimationFrame(f)};document.addEventListener('visibilitychange',vc)
      offs.push(()=>{io.disconnect();cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vc)})}
    // 1. rete sopra l'apertura
    const hero=document.querySelector('main>.hero:first-child')
    if(hero){const c=document.createElement('canvas');c.className='tnet';c.setAttribute('aria-hidden','true');hero.insertBefore(c,hero.querySelector('.in'));const g=c.getContext('2d')
      let W=0,H=0,P=[],mx=-9e3,my=-9e3
      const size=()=>{W=hero.clientWidth;H=hero.clientHeight;c.width=W*DPR;c.height=H*DPR;g.setTransform(DPR,0,0,DPR,0,0)
        const n=Math.round(Math.min(70,W*H/16000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.4+.6}))}
      size();const ro=new ResizeObserver(size);ro.observe(hero);offs.push(()=>{ro.disconnect();c.remove()})
      const mv=e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},ml=()=>{mx=my=-9e3}
      hero.addEventListener('mousemove',mv);hero.addEventListener('mouseleave',ml);offs.push(()=>{hero.removeEventListener('mousemove',mv);hero.removeEventListener('mouseleave',ml)})
      const D=140
      loop(hero,()=>{g.clearRect(0,0,W,H)
        for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1
          const dx=mx-p.x,dy=my-p.y,d=Math.hypot(dx,dy);if(d<180){p.x+=dx*.006;p.y+=dy*.006}}
        for(let i=0;i<P.length;i++){const a=P[i]
          for(let j=i+1;j<P.length;j++){const b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<D){g.strokeStyle=`rgba(191,232,201,${(1-d/D)*.28})`;g.lineWidth=1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()}}
          const dm=Math.hypot(a.x-mx,a.y-my);if(dm<180){g.strokeStyle=`rgba(255,199,44,${(1-dm/180)*.55})`;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(mx,my);g.stroke()}
          g.fillStyle='rgba(191,232,201,.75)';g.beginPath();g.arc(a.x,a.y,a.r,0,7);g.fill()}})}
    // 2. sfera 3D nel piè di pagina
    const fw=document.querySelector('footer .w')
    if(fw){const c=document.createElement('canvas');c.className='tsph';c.setAttribute('aria-hidden','true');fw.prepend(c);const g=c.getContext('2d')
      const N=window.innerWidth<700?260:520,pts=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.39996;pts.push([Math.cos(t)*r,y,Math.sin(t)*r])}
      let S=0;const size=()=>{S=c.clientWidth;c.width=S*DPR;c.height=S*DPR;g.setTransform(DPR,0,0,DPR,0,0)};size();const ro=new ResizeObserver(size);ro.observe(c);offs.push(()=>{ro.disconnect();c.remove()})
      let tx=0,ty=0,ax=.35,ay=0;const mv=e=>{tx=(e.clientY/window.innerHeight-.5)*.6;ty=(e.clientX/window.innerWidth-.5)*.8}
      if(fine){window.addEventListener('mousemove',mv,{passive:true});offs.push(()=>window.removeEventListener('mousemove',mv))}
      loop(c,t=>{g.clearRect(0,0,S,S);ay=t*.00012+ty;ax+=((.35+tx)-ax)*.05;const R=S*.42,cx=S/2,cy=S/2,sa=Math.sin(ay),ca=Math.cos(ay),sb=Math.sin(ax),cb=Math.cos(ax)
        for(const [x,y,z] of pts){const x1=x*ca+z*sa,z1=-x*sa+z*ca,y1=y*cb-z1*sb,z2=y*sb+z1*cb,k=(z2+1)/2
          g.fillStyle=k>.5?`rgba(191,232,201,${.15+k*.75})`:`rgba(120,170,160,${.08+k*.3})`;g.beginPath();g.arc(cx+x1*R,cy+y1*R,.6+k*1.6,0,7);g.fill()}
        g.strokeStyle='rgba(255,199,44,.35)';g.lineWidth=1;g.beginPath();g.ellipse(cx,cy,R*1.14,R*.3,-.35+Math.sin(t*.0003)*.08,0,7);g.stroke()})}
    // 3. inclinazione 3D seguendo il puntatore
    if(fine){const els=[...document.querySelectorAll('.card,.svc,.gpil .fig,.steps>div .fig,.gal article,.c3d,.certs li,.feat figure')]
      const mm=e=>{const el=e.currentTarget,r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
        el.style.transition='transform .08s linear';el.style.transform=`perspective(1000px) rotateX(${(-y*7).toFixed(2)}deg) rotateY(${(x*9).toFixed(2)}deg) translateY(-6px)`
        el.style.setProperty('--gx',`${(x+.5)*100}%`);el.style.setProperty('--gy',`${(y+.5)*100}%`);el.classList.add('tilt')}
      const ml=e=>{const el=e.currentTarget;el.style.transition='transform .6s cubic-bezier(.2,.7,.2,1)';el.style.transform='';el.classList.remove('tilt')}
      els.forEach(el=>{el.addEventListener('mousemove',mm);el.addEventListener('mouseleave',ml)});offs.push(()=>els.forEach(el=>{el.removeEventListener('mousemove',mm);el.removeEventListener('mouseleave',ml)}))}
    const CH0='01<>/#%&=+ABCDEFGHKLMNPRSTVXZ'
    const scr=el=>{if(!el)return;const nodes=[];const w=n=>n.childNodes.forEach(c=>{if(c.nodeType===3&&c.textContent.trim())nodes.push([c,c.dataset?.t||c.textContent]);else if(c.nodeType===1&&c.tagName!=='svg')w(c)});w(el)
      nodes.forEach(([n,s])=>{n._t=n._t||s});const t0=performance.now();const st=t=>{const k=Math.min((t-t0)/700,1)
        nodes.forEach(([n])=>{const s=n._t,keep=Math.floor(s.length*k);n.textContent=s.slice(0,keep)+[...s.slice(keep)].map(ch=>ch===' '?' ':CH0[(Math.random()*CH0.length)|0]).join('')})
        if(k<1)requestAnimationFrame(st);else nodes.forEach(([n])=>n.textContent=n._t)};requestAnimationFrame(st)}
    // 5. capitoli a tutto schermo: l'immagine attiva dipende da quanto si è scorso nella sezione
    document.querySelectorAll('section.chap').forEach(sec=>{const it=[...sec.querySelectorAll('.chap-i')],bars=[...sec.querySelectorAll('.chap-bars b')];let cur=0
      const on=()=>{const r=sec.getBoundingClientRect(),p=Math.min(Math.max(-r.top/(r.height-window.innerHeight),0),.9999),i=Math.floor(p*it.length);if(i!==cur){it.forEach(x=>x.classList.remove('prev'));it[cur].classList.replace('on','prev');it[i].classList.add('on');cur=i}
        const fr=p*it.length-i;bars.forEach((b,j)=>b.style.setProperty('--f',j<i?1:j===i?fr.toFixed(3):0))}
      window.addEventListener('scroll',on,{passive:true});on();offs.push(()=>window.removeEventListener('scroll',on))
      // il nome del luogo si "decodifica" a ogni cambio di capitolo
      it.forEach(x=>new MutationObserver(()=>{if(x.classList.contains('on'))scr(x.querySelector('.chap-pl'))}).observe(x,{attributes:true,attributeFilter:['class']}))})
    // 4. occhielli che si decodificano
    const CH='01<>/#%&=+ABCDEFGHKLMNPRSTVXZ'
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target)
      const nodes=[];const w=n=>n.childNodes.forEach(c=>{if(c.nodeType===3&&c.textContent.trim())nodes.push([c,c.textContent]);else if(c.nodeType===1&&c.tagName!=='svg')w(c)});w(e.target)
      const t0=performance.now(),dur=650;const st=t=>{const k=Math.min((t-t0)/dur,1)
        nodes.forEach(([n,s])=>{const keep=Math.floor(s.length*k);n.textContent=s.slice(0,keep)+[...s.slice(keep)].map(ch=>ch===' '?' ':CH[(Math.random()*CH.length)|0]).join('')})
        if(k<1)requestAnimationFrame(st);else nodes.forEach(([n,s])=>n.textContent=s)};requestAnimationFrame(st)}),{threshold:.8})
    document.querySelectorAll('main .eyebrow').forEach(el=>io.observe(el));offs.push(()=>io.disconnect())
    return()=>offs.forEach(f=>f())
  },[])
  return null}
