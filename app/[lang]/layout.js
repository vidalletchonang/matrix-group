import Link from 'next/link'
import {notFound} from 'next/navigation'
import Nav from '../../components/Nav'
import {SITE,SOCIAL} from '../../lib/site'
import {LANGS,dict,href,BASE} from '../../lib/i18n'
import {WaFloat,Social} from '../../components/ui'
import Motion from '../../components/Motion'
import '@fontsource-variable/archivo/wdth.css'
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
export default async function Root({children,params}){const {lang}=await params;if(!LANGS.includes(lang))notFound();const t=dict(lang);const f=t.footer;const tel=SITE.tel.replace(/ /g,'')
  return(<html lang={lang} suppressHydrationWarning><head><link rel="icon" href="/favicon.ico" sizes="48x48"/><link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
{/* Sipario d'apertura: solo sulla home, alla prima visita della sessione, senza animazioni ridotte. Se lo script non gira, il sipario non appare. */}
<script dangerouslySetInnerHTML={{__html:"try{var k='mg-sipario';if(/^\\/(en|fr|de|es)?\\/?$/.test(location.pathname)&&!sessionStorage.getItem(k)&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-sipario','');sessionStorage.setItem(k,'1')}catch(e){}"}}/></head><body>
<div className="sipario" aria-hidden="true"><div className="sp l"/><div className="sp r"/><div className="sp-in"><img src="/logo-dark.svg" alt="" width="1885" height="640"/><span>{t.top}</span></div></div>
<a className="skip" href="#main">{t.nav.skip}</a>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld(lang,t))}}/>
{lang==='it'&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'Matrix Group',alternateName:['Matrix Group Modena','matrix-group.it'],url:BASE+'/',publisher:{'@id':BASE+'/#org'}})}}/>}
<div className="topbar"><div className="w"><span>{t.top}</span><span><a href={`tel:${tel}`}>{SITE.tel}</a> · <a href={`https://wa.me/${tel.replace('+','')}`} target="_blank" rel="noopener">WhatsApp</a> · <a href={`mailto:${SITE.mail}`}>{SITE.mail}</a></span></div></div>
<header><div className="w"><Link className="logo" href={href(lang,'/')} aria-label="Matrix Group, home"><img src="/logo.svg" alt="Matrix Group" width="1885" height="640"/></Link><Nav t={t.nav} lang={lang} sv={[['/servizi/consulenza-cantiere',t.footer.cons],['/servizi/sicurezza-rspp',t.footer.sic],['/servizi/progettazione-impianti',t.footer.prog],['/servizi/sanificazione-aria',t.footer.san]]}/></div></header>
<main id="main">{children}</main>
<footer><div className="w"><div className="cols">
<div><img className="flogo" src="/logo-dark.svg" alt="Matrix Group" width="1885" height="640"/><p>{f.tag}<br/>{SITE.addr}</p><Social label={t.ct.follow}/></div>
<div><h4>{f.servizi}</h4><Link href={href(lang,'/servizi/consulenza-cantiere')}>{f.cons}</Link><Link href={href(lang,'/servizi/sicurezza-rspp')}>{f.sic}</Link><Link href={href(lang,'/servizi/progettazione-impianti')}>{f.prog}</Link><Link href={href(lang,'/servizi/sanificazione-aria')}>{f.san}</Link><Link href={href(lang,'/progetti')}>{f.ambiti}</Link></div>
<div><h4>{f.azienda}</h4><Link href={href(lang,'/chi-siamo')}>{f.chi}</Link><Link href={href(lang,'/chi-siamo')+'#valori'}>{f.valori}</Link><Link href={href(lang,'/faq')}>{f.faq}</Link></div>
<div><h4>{f.contatti}</h4><Link href={href(lang,'/contatti')}>{f.scrivi}</Link><a href={`mailto:${SITE.mail}`}>{SITE.mail}</a><a href={`tel:${tel}`}>{t.ct.call}: {SITE.tel}</a><a href={`https://wa.me/${tel.replace('+','')}`} target="_blank" rel="noopener">WhatsApp</a><a href={`sms:${tel}`}>{t.ct.sms}</a></div>
</div><div className="cp"><span>© 2026 {SITE.name} · {f.piva} {SITE.piva} · {f.sede}: {SITE.addr}</span><span><Link href={href(lang,'/privacy')}>{f.privacy}</Link> · <Link href={href(lang,'/cookie-policy')}>{f.cookie}</Link></span></div></div></footer>
<WaFloat c={t.ct}/>
<Motion/>
</body></html>)}
