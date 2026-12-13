'use client'
import {useEffect,useState,useRef} from 'react'
import {Armchair,ShieldCheck,Brush,Scissors,MapPin,CalendarDays,Clock3,X,Pause,Play,ChevronRight,ChevronLeft,Plus,Phone,MessageCircle,Menu,Check} from 'lucide-react'
import defaults from "./data.json"
const maps="https://www.google.com/maps/search/?api=1&query=Fezal+Hair+Salon+Trou+aux+Biches&query_place_id=ChIJmymGnNOtfSERVwweEn865bQ"
const local=()=>new Date(Date.now()+14400000).toISOString()
function slots(date:string,duration:number){
const day=new Date(date+'T12:00Z').getUTCDay(),start=[4,5].includes(day)?600:510,end=day===0?780:1140,out=[]
for(let n=start;n+duration<=end;n+=15){
const time=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
if(date+'T'+time>local().slice(0,16))out.push(time)
}
return out
}
const links=[['Home','top'],['About','about'],['Services','services'],['Gallery','gallery'],['Pricing','pricing'],['Contact','visit']]
function Logo(){return <a href="#top" className="logo" aria-label="Fezal Hair Salon"><b>F</b>FEZAL<small>Hair Salon</small></a>}
export default function Page(){
const [i,I]=useState(0),[pause,P]=useState(false),[cat,C]=useState('All'),[modal,M]=useState(''),[id,S]=useState('0'),[date,D]=useState(''),[time,T]=useState(''),[name,N]=useState(''),[menu,U]=useState(false),[error,E]=useState(false)
const d=defaults
const dialog=useRef<HTMLDialogElement>(null),touch=useRef(0)
useEffect(()=>{
P(matchMedia('(prefers-reduced-motion: reduce)').matches)
},[])
useEffect(()=>{if(modal){dialog.current?.showModal();document.body.style.overflow='hidden'}else{dialog.current?.close();document.body.style.overflow=''}},[modal])
useEffect(()=>{if(!pause&&!modal&&d.slides.length>1){const timer=setTimeout(()=>I((i+1)%d.slides.length),5000);return ()=>clearTimeout(timer)}},[i,pause,modal,d])
const find=(key:string)=>d.services.find(x=>x.id===key)||d.services[0]
const slide=d.slides[i]||{service:d.services[0].id,image:'./assets/hero.jpg',title:'',poster:false},featured=find(slide.service),selected=find(id)
const move=(n:number)=>{if(d.slides.length)I((i+n+d.slides.length)%d.slides.length)}
function book(key:string){S(key);D('');T('');U(false);M('book')}
function close(){M("")}
const wa='https://wa.me/'+d.phone+'?text=',chat=wa+encodeURIComponent('Hi Fezal Hair Salon! Can I ask about an appointment?')
const available=date?slots(date,selected.time):[]
const draft=wa+encodeURIComponent('Hi Fezal Hair Salon, I’m '+name.trim()+'. Could I book '+selected.name+' (Rs '+selected.price+') on '+date+' at '+time+' Mauritius time? Please confirm availability.')
const [start,shift]=useState(0),[all,expand]=useState(false)
const stock=!slide.poster&&!slide.title&&['./assets/hero.jpg','./assets/haircut.jpg','./assets/colour.jpg'].includes(slide.image)
const title=slide.title||featured.name
const first=stock&&slide.image==='./assets/hero.jpg'
const list=all?d.services.filter(s=>cat==='All'||s.category===cat):Array.from({length:Math.min(4,d.services.length)},(_,n)=>d.services[(start+n)%d.services.length])
const [gallery,show]=useState(false),[pricing,prices]=useState(false)
useEffect(()=>{function sync(){if(location.hash==='#pricing')prices(true);if(location.hash==='#gallery')show(true)}sync();window.addEventListener('hashchange',sync);return ()=>window.removeEventListener('hashchange',sync)},[])
const navLinks=links.map(([label,key])=><a key={key} href={'#'+key} onClick={()=>{U(false);if(key==='gallery')show(true);if(key==='pricing')prices(true)}}>{label}</a>)
const turn=(delta:number)=>shift((start+delta+d.services.length)%d.services.length)
const swipe=useRef(0)
return <div id="top">
<a className="ribbon" href={chat} target="_blank" rel="noopener"><Scissors size={17}/>Book your visit on WhatsApp</a>
<header><div className="wrap bar"><Logo/><nav>{navLinks}</nav>
<button className="btn" onClick={()=>book(d.services[0].id)}>Book now</button>
<button className="menu" aria-label="Menu" aria-expanded={menu} onClick={()=>U(!menu)}>{menu?<X/>:<Menu/>}</button>
{menu&&<div className="dropdown">{navLinks}<a href={chat} target="_blank">WhatsApp</a></div>}</div></header>
<main onClick={()=>U(false)}>
<section className={'hero '+(slide.poster?'poster':'')} aria-label="Salon highlights" onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>60)move(dx<0?1:-1)}}>
<img key={slide.image} className="cover" src={first?'./assets/portrait.webp':slide.image} alt={slide.poster?title:''}/>
<div className="wrap stage"><div key={i} className="copy">
{!slide.poster&&<><div className="eyebrow">{first?'Look good. Feel confident.':'Fezal Hair Salon'}</div>
<h1 className={title.length>24&&!first?'long':''}>{first?<>More Than <br/>a <em>Haircut</em></>:stock?<>{title.split(' ')[0]} <br/><em>{title.split(' ').slice(1).join(' ')}</em></>:title}</h1>
<div className="rule"/>
<p>{first?<>Precision cuts. Clean fades.<br/>Men’s grooming in Trou aux Biches.</>:<>{featured.name} · Rs {featured.price}<br/>{featured.time} minutes</>}</p></>}
<div className="ctas"><button className="btn" onClick={()=>book(first?d.services[0].id:featured.id)}>{slide.poster?'Book now':'Book your appointment'}</button>{!slide.poster&&<a className="btn outline" href="#services">View services</a>}</div>
</div>
{d.slides.length>1&&<div className="control">{d.slides.map((_,n)=><button key={n} className={n===i?'active':''} onClick={()=>I(n)} aria-label={'Slide '+(n+1)}/>)}<button aria-label={pause?'Play':'Pause'} onClick={()=>P(!pause)}>{pause?<Play size={14}/>:<Pause size={14}/>}</button></div>}
</div></section>
<div className="benefits"><div className="wrap">
<div><Armchair/><span><b>Personal cuts</b>Choose your length and finish.</span></div>
<div><Brush/><span><b>Beard care</b>Trims, shaping and clean shaves.</span></div>
<div><CalendarDays/><span><b>Easy booking</b>Pick a time and request it on WhatsApp.</span></div>
<div><ShieldCheck/><span><b>Clear pricing</b>See the price before you book.</span></div>
</div></div>
<section className="wrap services" id="services"><div className="intro"><div className="eyebrow">Our services</div><h2>Precision in<br/> Every <em>Detail</em></h2>
<p>From classic cuts to skin fades, find your style.</p><button className="btn" onClick={()=>{expand(!all);C('All')}}>{all?'Show featured':'View all services'}</button></div>
<div className="collection">
{all&&<div className="filters">{['All',...new Set(d.services.map(x=>x.category))].map(c=><button key={c} aria-pressed={cat===c} onClick={()=>C(c)}>{c}</button>)}</div>}
<div className="cards" onTouchStart={e=>swipe.current=e.touches[0].clientX} onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-swipe.current;if(!all&&Math.abs(dx)>60)turn(dx<0?1:-1)}}>
{list.map(s=><button className="card" key={s.id} onClick={()=>book(s.id)}><img src={s.image} alt=""/><div><strong>{s.name}</strong><span>Rs {s.price}</span></div></button>)}</div>
{!all&&d.services.length>1&&<div className="arrows"><button aria-label="Previous service" onClick={()=>turn(-1)}><ChevronLeft/></button><button aria-label="Next service" onClick={()=>turn(1)}><ChevronRight/></button></div>}</div></section>
<section id="about"><div className="story"><div className="eyebrow">Trou aux Biches</div><h2>Your Style,<br/>Our Passion.</h2><p>Bring a reference photo or talk through your cut with your barber.</p><i>Fezal Hair Salon</i></div>
<button className="interior" aria-label="View gallery" onClick={()=>{show(!gallery);location.hash='gallery'}}><img src="./assets/hero.jpg" alt="Salon interior"/></button>
<div className="invite"><CalendarDays/><div><div className="eyebrow">Ready for a fresh look?</div><h2>Book Your <br/>Appointment Today</h2><button className="btn" onClick={()=>book(d.services[0].id)}>Book now</button></div></div></section>
<section id="gallery" className="wrap"><details open={gallery} onToggle={e=>show(e.currentTarget.open)}><summary>Gallery</summary><div className="gallery">{[...new Set(d.services.map(x=>x.image))].map((src,n)=><button key={src} aria-label={'View photo '+(n+1)} onClick={()=>M(src)}><img loading="lazy" src={src} alt="Salon work"/></button>)}</div></details></section>
<section id="pricing" className="wrap"><details open={pricing} onToggle={e=>prices(e.currentTarget.open)}><summary>Service pricing</summary>{d.services.map(s=><button className="line" key={s.id} onClick={()=>book(s.id)}><span>{s.name}</span><span>{s.time} min</span><b>Rs {s.price}</b></button>)}</details></section>
</main><footer id="visit"><div className="wrap foot"><div><Logo/></div><div><h3>Quick links</h3>{navLinks}</div><div><h3>Services</h3>{d.services.slice(0,5).map(s=><button key={s.id} onClick={()=>book(s.id)}>{s.name}</button>)}</div><div><h3>Contact us</h3><a href={maps} target="_blank"><MapPin/>Trou aux Biches 22314, Mauritius</a><a href={'tel:+'+d.phone}><Phone/>+{d.phone.replace(/^(230)(....)(....)$/,'$1 $2 $3')}</a><a href={chat} target="_blank"><MessageCircle/>WhatsApp</a></div><div><h3>Opening hours</h3><p>Mon – Wed, Sat · 8:30 am – 7 pm</p><p>Thu – Fri · 10 am – 7 pm</p><p>Sun · 8:30 am – 1 pm</p></div></div><div className="end">© Fezal Hair Salon · Trou aux Biches</div></footer>
<dialog ref={dialog} onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}><div className="inner"><button aria-label="Close" className="close" onClick={close}><X/></button>
{modal==='book'?<><h2>Book a visit</h2><label>Service<select value={id} onChange={e=>{S(e.target.value);T('')}}>{d.services.map(s=><option key={s.id} value={s.id}>{s.name} · Rs {s.price}</option>)}</select></label>
<div className="summary"><Clock3 size={18}/>{selected.time} min · Rs {selected.price}</div>
<label>Preferred date<input type="date" value={date} min={local().slice(0,10)} onChange={e=>{D(e.target.value);T('')}}/></label>
{date&&<><p>Preferred time · Mauritius</p><div className="times">{available.map(t=><button key={t} aria-pressed={time===t} onClick={()=>T(t)}>{t}</button>)}{!available.length&&'No times left. Choose another date.'}</div></>}
<label>Your name<input autoComplete="name" value={name} maxLength={70} onChange={e=>N(e.target.value)}/></label>
<p>Send your request on WhatsApp. Your appointment is confirmed when the salon replies.</p>
{name.trim()&&available.includes(time)?<a className="btn full" href={draft} onClick={e=>{if(!slots(date,selected.time).includes(time)){e.preventDefault();T('')}}} target="_blank" rel="noopener"><MessageCircle/>Continue to WhatsApp</a>:<button className="btn full" disabled>Continue to WhatsApp</button>}<a className="call" href={'tel:+'+d.phone}>Call the salon</a></>:modal&&<img className="zoom" src={modal} alt="Salon gallery"/>}
</div></dialog></div>
}
import {createRoot} from 'react-dom/client';createRoot(document.getElementById('root')!).render(<Page/>);
