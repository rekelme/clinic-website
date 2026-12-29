import {createRoot} from 'react-dom/client'
import {useEffect,useState,type ReactNode} from 'react'
import {motion,MotionConfig,AnimatePresence,useScroll,useTransform,useReducedMotion} from 'framer-motion'
import './index.css'
import {T,SERVICES,PRICES,PHONE,INSTA,MAP_QUERY,type Lang} from './content'
import hero from './assets/hero.webp'
import lips from './assets/lips.webp'
import gloss from './assets/gloss.webp'
import r1 from './assets/r1.webp'
import r2 from './assets/r2.webp'
import r3 from './assets/r3.webp'
import map from './assets/map.webp'
const IMG:Record<string,string>={lips,gloss}
const NAV=['about','services','prices','gallery','team','contact'] as const
const mapsUrl='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(MAP_QUERY)
const Reveal=({children,className=''}:{children:ReactNode;className?:string})=><motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.8}}>{children}</motion.div>
function App(){
 const [lang,setLang]=useState<Lang>('fa'),[open,setOpen]=useState(false)
 const i={fa:0,en:1,ar:2}[lang], t=(k:keyof typeof T)=>T[k][i]
 useEffect(()=>{const d=document.documentElement;d.lang=lang;d.dir=lang==='en'?'ltr':'rtl';document.title=T.brand[i]},[lang,i])
 const {scrollY}=useScroll(), reduce=useReducedMotion(), y=useTransform(scrollY,[0,800],[0,reduce?0:60])
 const num=(n:number)=>{const s=n.toLocaleString('en-US');return lang==='en'?s:s.replace(/\d/g,d=>(lang==='fa'?'۰۱۲۳۴۵۶۷۸۹':'٠١٢٣٤٥٦٧٨٩')[+d])}
 const Switch=()=><div className="flex gap-3 text-sm" role="group" aria-label="Language">{([['fa','فا'],['en','EN'],['ar','ع']] as const).map(([l,n])=><button key={l} onClick={()=>setLang(l)} aria-pressed={lang===l} className={`min-w-8 border-b ${lang===l?'border-gold':'border-transparent opacity-60'}`}>{n}</button>)}</div>
 const links=NAV.map(k=><a key={k} href={'#'+k} onClick={()=>setOpen(false)} className="hover:text-gold transition-colors">{t(k)}</a>)
 return <MotionConfig reducedMotion="user">
  <header className="fixed inset-x-0 top-0 z-20 bg-ivory/90 backdrop-blur border-b border-beige">
   <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between gap-4">
    <a href="#top" className="text-base">{t('brand')}</a>
    <nav className="hidden lg:flex gap-6 text-sm">{links}</nav>
    <div className="flex gap-4 items-center"><Switch/><button className="lg:hidden text-2xl" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?'×':'≡'}</button></div>
   </div>
   <AnimatePresence>{open&&<motion.nav initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="lg:hidden overflow-hidden"><div className="flex flex-col gap-3 px-6 py-5">{links}</div></motion.nav>}</AnimatePresence>
  </header>
  <main id="top">
   <section className="min-h-svh max-w-6xl mx-auto px-6 pt-28 pb-12 grid md:grid-cols-2 gap-12 items-center">
    <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:1}}>
     <h1 className="text-[clamp(2.6rem,6vw,4.8rem)]">{t('h1')}</h1><p className="my-6 text-lg">{t('sub')}</p>
     <div className="flex flex-wrap gap-3"><a className="btn solid" href={'tel:'+PHONE}>{t('book')}</a><a className="btn" href="#services">{t('explore')}</a></div>
    </motion.div>
    <motion.div style={{y}} className="w-full max-w-md justify-self-center"><img src={hero} alt="" className="arch w-full aspect-[4/5] object-cover object-[45%_50%]"/></motion.div>
   </section>
   <section id="about" className="bg-blush/50"><Reveal className="wrap text-center"><h2>{t('aboutH')}</h2><p className="mt-6 max-w-xl mx-auto text-lg">{t('aboutP')}</p></Reveal></section>
   <section id="services" className="wrap"><h2 className="mb-12">{t('services')}</h2>
    <div className="grid md:grid-cols-2 gap-10">{SERVICES.map(s=><Reveal key={s.t[0]} className={s.img?'':'border-t border-gold pt-6'}>
     {s.img&&<div className="overflow-hidden mb-5"><img loading="lazy" src={IMG[s.img]} alt={s.t[i]} className="w-full aspect-[4/3] object-cover transition duration-700 hover:scale-105"/></div>}
     <h3 className="text-2xl mb-3">{s.t[i]}</h3><ul>{s.l.map(l=><li key={l[0]}>{l[i]}</li>)}</ul></Reveal>)}</div></section>
   <section id="prices" className="bg-beige/50"><div className="wrap"><h2 className="mb-12">{t('offers')}</h2>
    <div className="grid lg:grid-cols-3 gap-6 items-start">{PRICES.map(g=><Reveal key={g.t[0]} className="bg-ivory p-7"><h3 className="text-xl mb-4">{g.t[i]}</h3><ul>{g.i.map(p=><li key={p.n[0]} className="py-3 border-t border-beige"><div className="text-sm">{p.n[i]}</div><div className="text-lg font-normal">{p.p.map(num).join(' / ')} <small>{t('toman')}{p.per&&' · '+t('per')}</small></div></li>)}</ul></Reveal>)}</div>
    <p className="mt-6 text-sm">{t('note')}</p></div></section>
   <section id="gallery" className="wrap"><h2 className="mb-12">{t('gallery')}</h2>
    <div className="columns-1 md:columns-2 gap-5">{[r1,lips,r2,gloss,r3,hero].map((s,n)=><Reveal key={n} className="mb-5 break-inside-avoid"><img loading="lazy" src={s} alt={`${t('gallery')} ${n+1}`} className="w-full"/></Reveal>)}</div>
    <p className="text-sm">{t('galleryNote')}</p></section>
   <section id="team" className="bg-blush/50"><Reveal className="wrap text-center"><h2>{t('team')}</h2><h3 className="mt-8 text-2xl">{t('brand')}</h3><p>{t('teamP')}</p></Reveal></section>
   <section id="contact" className="wrap grid md:grid-cols-2 gap-10 items-center"><div><h2>{t('contact')}</h2>
     <a dir="ltr" href={'tel:'+PHONE} className="block w-fit text-3xl my-6">{PHONE}</a>
     <div className="flex flex-wrap gap-3"><a className="btn solid" href={'tel:'+PHONE}>{t('call')}</a><a className="btn" href={INSTA} target="_blank" rel="noreferrer">{t('ig')}</a></div></div>
    <div><a href={mapsUrl} target="_blank" rel="noreferrer"><img src={map} alt={t('map')} className="w-full"/></a><a className="btn mt-3" href={mapsUrl} target="_blank" rel="noreferrer">{t('map')}</a></div></section>
  </main>
  <footer className="bg-ink text-ivory"><div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-6">
   <div className="text-xl">{t('brand')}</div><nav className="flex flex-wrap gap-5 text-sm">{links}</nav>
   <div className="flex flex-wrap gap-6 items-center"><a dir="ltr" href={'tel:'+PHONE}>{PHONE}</a><a dir="ltr" href={INSTA}>@dr_samane_pakdelnia</a><Switch/></div>
   <small>© {new Date().getFullYear()} {t('brand')}</small></div></footer>
 </MotionConfig>
}
createRoot(document.getElementById('root')!).render(<App/>)
