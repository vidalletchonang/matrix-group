'use client'
import {useEffect} from 'react'
import {usePathname} from 'next/navigation'
// Il "filo verde": una linea che scorre lungo la pagina e collega le sezioni una all'altra.
// Si disegna mentre si scorre; ogni sezione ha un nodo che si accende quando la si raggiunge,
// e un punto luminoso ne segue la punta. Sugli schermi larghi ondeggia nel margine, sui telefoni resta dritta sul bordo.
// Con "riduci movimento" la linea non compare.
const NS='http://www.w3.org/2000/svg'
const mk=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e}
export default function Thread(){
  const path=usePathname()
  useEffect(()=>{
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const main=document.querySelector('main');if(!main)return
    const svg=mk('svg',{class:'thr','aria-hidden':'true'})
    const defs=mk('defs',{}),gr=mk('linearGradient',{id:'thrg',x1:0,y1:0,x2:0,y2:1})
    gr.append(mk('stop',{offset:'0','stop-color':'#2FA866'}),mk('stop',{offset:'.55','stop-color':'#7ACB8F'}),mk('stop',{offset:'1','stop-color':'#FFC72C'}))
    defs.append(gr);svg.append(defs)
    const base=mk('path',{class:'thr-b'}),line=mk('path',{class:'thr-l',stroke:'url(#thrg)'}),gN=mk('g',{}),head=mk('circle',{class:'thr-h',r:5})
    svg.append(base,line,gN,head);main.append(svg)
    let L=0,samples=[],nodes=[],y0=0,y1=0,raf=0
    const build=()=>{
      const W=document.documentElement.clientWidth,H=main.scrollHeight
      svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`)
      const g=Math.max(0,(W-1180)/2)
      const xs=g>90?[g*.32,g*.68]:[W>820?14:7,W>820?14:7]
      const kids=[...main.children].filter(e=>e!==svg&&e.offsetHeight>80)
      const first=kids[0]&&kids[0].classList.contains('hero')?1:0
      const pts=kids.slice(first).map((e,i)=>[xs[i%2],e.offsetTop+(e.offsetHeight>500?110:Math.min(60,e.offsetHeight/2))])
      if(pts.length<2){svg.style.display='none';return}svg.style.display=''
      y0=pts[0][1];const last=kids[kids.length-1];y1=last.offsetTop+last.offsetHeight-40;pts.push([xs[pts.length%2],y1])
      let d=`M${pts[0][0]} ${pts[0][1]}`
      for(let i=1;i<pts.length;i++){const [xp,yp]=pts[i-1],[x,y]=pts[i],m=(y-yp)/2;d+=` C${xp} ${yp+m} ${x} ${y-m} ${x} ${y}`}
      base.setAttribute('d',d);line.setAttribute('d',d)
      L=line.getTotalLength();line.style.strokeDasharray=L;samples=[]
      for(let s=0;s<=160;s++){const l=L*s/160;samples.push([l,line.getPointAtLength(l).y])}
      gN.replaceChildren();nodes=pts.slice(0,-1).map(([x,y])=>{const c=mk('circle',{class:'thr-n',cx:x,cy:y,r:5});gN.append(c);return [c,y]})
      tick()
    }
    const tick=()=>{raf=0
      const top=main.getBoundingClientRect().top,yv=-top+innerHeight*.62
      let l=0
      if(yv<=y0)l=0;else if(yv>=y1)l=L;else{for(let i=1;i<samples.length;i++){if(samples[i][1]>=yv){const [la,ya]=samples[i-1],[lb,yb]=samples[i];l=la+(lb-la)*((yv-ya)/Math.max(1,yb-ya));break}}}
      line.style.strokeDashoffset=L-l
      const p=line.getPointAtLength(Math.max(0,l));head.setAttribute('cx',p.x);head.setAttribute('cy',p.y);head.style.opacity=l>2&&l<L-2?1:0
      for(const [c,y] of nodes)c.classList.toggle('on',y<=p.y+2)
    }
    const on=()=>{if(!raf)raf=requestAnimationFrame(tick)}
    let rt;const ro=new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(build,120)})
    ro.observe(main);addEventListener('scroll',on,{passive:true});build()
    return()=>{ro.disconnect();removeEventListener('scroll',on);cancelAnimationFrame(raf);clearTimeout(rt);svg.remove()}
  },[path])
  return null
}
