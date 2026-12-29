import Link from 'next/link'
import {notFound} from 'next/navigation'
import Nav from '../../components/Nav'
import Thread from '../../components/Thread'
import {SITE,SOCIAL} from '../../lib/site'
import {LANGS,dict,href,BASE} from '../../lib/i18n'
import {WaFloat,Social} from '../../components/ui'
import Motion from '../../components/Motion'
import Premium from '../../components/Premium'
import Tech from '../../components/Tech'
import Extra from '../../components/Extra'
import '@fontsource-variable/archivo/wght.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import 'lenis/dist/lenis.css'
import '../globals.css'

export function generateStaticParams(){return LANGS.map(lang=>({lang}))}
export async function generateMetadata({params}){const {lang}=await params;const t=dict(lang)
  return{metadataBase:new URL(BASE),title:{default:t.meta.title,template:'%s | Matrix Group'},description:t.meta.desc,openGraph:{type:'website',locale:t.locale,siteName:'Matrix Group'}}}
export const viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#06343A'}

// Dati strutturati per Google (scheda aziendale): solo dati reali dell'azienda
const ld=(lang,t)=>({'@context':'https://schema.org','@type':'ProfessionalService','@id':BASE+'/#org',name:'Matrix Group',legalName:SITE.name,url:BASE+href(lang,'/'),logo:BASE+'/logo-512.png',image:BASE+'/hero-home.webp',description:t.meta.desc,telephone:SITE.tel.replace(/ /g,''),email:SITE.mail,vatID:'IT'+SITE.piva,
  address:{'@type':'PostalAddress',streetAddress:'Via Tommaso Frignani 103-105-107',postalCode:'41125',addressLocality:'Modena',addressRegion:'MO',addressCountry:'IT'},
  contactPoint:{'@type':'ContactPoint',telephone:SITE.tel.replace(/ /g,''),email:SITE.mail,contactType:'customer service',availableLanguage:['it','en','fr','de','es']},
  sameAs:[SOCIAL.fb,SOCIAL.ig]})
// Sipario d'apertura: resta chiuso almeno 1,5 s (al massimo 3,5 s) finché i caratteri sono pronti, poi si apre in 1,6 s; clic o Esc lo aprono subito
const sipario=tag=>`<div class="sipario" id="sipario" aria-hidden="true"><div class="sp l"></div><div class="sp r"></div><div class="sp-in"><img src="/logo-dark.svg" alt="" width="1885" height="640"/><span>${tag}</span></div></div><script>(function(){var e=document.getElementById('sipario'),h=document.documentElement;if(!e)return;if(!h.hasAttribute('data-sipario')){e.remove();return}e.classList.add('is-managed');h.classList.add('sp-lock');var t0=performance.now(),ready=false,done=false;function ok(){ready=true}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ok,ok);else ok();var iv=setInterval(function(){var el=performance.now()-t0;if(el>=3500||(ready&&el>=1500))part(1600)},100);function part(ms){if(done)return;done=true;clearInterval(iv);e.style.setProperty('--ms',ms+'ms');e.classList.add('is-parting');setTimeout(end,ms+80)}function end(){removeEventListener('keydown',key);h.classList.remove('sp-lock');h.removeAttribute('data-sipario');e.remove()}function key(v){if(v.key==='Escape')part(600)}e.addEventListener('pointerdown',function(){part(600)});addEventListener('keydown',key)})()</script>`
export default async function Root({children,params}){const {lang}=await params;if(!LANGS.includes(lang))notFound();const t=dict(lang);const f=t.footer;const tel=SITE.tel.replace(/ /g,'')
  return(<html lang={lang} suppressHydrationWarning><head><link rel="icon" href="/favicon.ico" sizes="48x48"/><link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
{/* Sipario d'apertura: alla prima pagina della visita (sessione), senza animazioni ridotte. Se lo script non gira, il sipario non appare. */}
<script dangerouslySetInnerHTML={{__html:"try{var k='mg-sipario';if(!sessionStorage.getItem(k)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-sipario','');sessionStorage.setItem(k,'1')}catch(e){}"}}/></head><body>
<div suppressHydrationWarning dangerouslySetInnerHTML={{__html:sipario(t.top)}}/>
<a className="skip" href="#main">{t.nav.skip}</a>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld(lang,t))}}/>
{lang==='it'&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'Matrix Group',alternateName:['Matrix Group Modena','matrix-group.it'],url:BASE+'/',publisher:{'@id':BASE+'/#org'}})}}/>}
<div className="topbar"><div className="w"><span>{t.top}</span><span><a href={`tel:${tel}`}>{SITE.tel}</a> · <a href={`https://wa.me/${tel.replace('+','')}`} target="_blank" rel="noopener">WhatsApp</a> · <a href={`mailto:${SITE.mail}`}>{SITE.mail}</a></span></div></div>
<header><div className="w"><Link className="logo" href={href(lang,'/')} aria-label="Matrix Group, home"><img src="/logo.svg" alt="Matrix Group" width="1885" height="640"/></Link><Nav t={t.nav} lang={lang} tag={t.footer.tag} ct={{tel:`tel:${tel}`,wa:`https://wa.me/${tel.replace('+','')}`,mail:`mailto:${SITE.mail}`,call:t.ct.call}} sv={[['/servizi/consulenza-cantiere',t.footer.cons],['/servizi/sicurezza-rspp',t.footer.sic],['/servizi/progettazione-impianti',t.footer.prog],['/servizi/sanificazione-aria',t.footer.san],['/servizi/materiali-innovativi',t.footer.mat]].map((x,i)=>[...x,t.nav.dd[i]])}/></div></header>
<main id="main">{children}</main>
<footer><div className="w"><p className="fbig" aria-hidden="true">{f.tag.split(/,\s*/).map((x,i)=>i?<em key={i}>{x}</em>:<span key={i}>{x}, </span>)}</p><div className="cols">
<div><img className="flogo" src="/logo-dark.svg" alt="Matrix Group" width="1885" height="640"/><p>{f.tag}<br/>{SITE.addr}</p><Social label={t.ct.follow}/></div>
<div><h4>{f.servizi}</h4><Link href={href(lang,'/servizi/consulenza-cantiere')}>{f.cons}</Link><Link href={href(lang,'/servizi/sicurezza-rspp')}>{f.sic}</Link><Link href={href(lang,'/servizi/progettazione-impianti')}>{f.prog}</Link><Link href={href(lang,'/servizi/sanificazione-aria')}>{f.san}</Link><Link href={href(lang,'/servizi/materiali-innovativi')}>{f.mat}</Link><Link href={href(lang,'/progetti')}>{f.ambiti}</Link></div>
<div><h4>{f.azienda}</h4><Link href={href(lang,'/chi-siamo')}>{f.chi}</Link><Link href={href(lang,'/chi-siamo')+'#valori'}>{f.valori}</Link><Link href={href(lang,'/faq')}>{f.faq}</Link></div>
<div><h4>{f.contatti}</h4><Link href={href(lang,'/contatti')}>{f.scrivi}</Link><a href={`mailto:${SITE.mail}`}>{SITE.mail}</a><a href={`tel:${tel}`}>{t.ct.call}: {SITE.tel}</a><a href={`https://wa.me/${tel.replace('+','')}`} target="_blank" rel="noopener">WhatsApp</a><a href={`sms:${tel}`}>{t.ct.sms}</a></div>
</div><div className="cp"><span>© 2026 {SITE.name} · {f.piva} {SITE.piva} · {f.sede}: {SITE.addr}</span><span><Link href={href(lang,'/privacy')}>{f.privacy}</Link> · <Link href={href(lang,'/cookie-policy')}>{f.cookie}</Link></span></div></div></footer>
<WaFloat c={t.ct} lang={lang} cta={t.nav.cta}/>
<div id="sprog" aria-hidden="true"/><Premium/><Tech/><Thread/><Extra/><Motion/>
</body></html>)}
