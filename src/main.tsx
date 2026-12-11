import {Value} from './Value';
import {Education} from './Education';
import {CameraRoll} from './CameraRoll';
import {PressAKey} from './PressAKey';
import {Projects} from './Projects';
import {About} from './About';
import {Marquee} from './Marquee';
import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {useReducedMotion} from 'framer-motion';
import {Pause,Play,Copy,Check} from 'lucide-react';
import {FadeIn} from './FadeIn';import {Magnet} from './Magnet';import {content as c} from './content';
import './style.css';
import './valueMobile.css';
function App(){const reduced=useReducedMotion();const [manual,setManual]=useState(()=>{try{return localStorage.getItem('studio-motion')==='paused'}catch{return false}});const paused=!!reduced||manual;const [copied,setCopied]=useState(false);const [failed,setFailed]=useState(false);
 useEffect(()=>{try{localStorage.setItem('studio-motion',manual?'paused':'playing')}catch{}},[manual]);
 useEffect(()=>{if(!copied)return;const t=setTimeout(()=>setCopied(false),2000);return()=>clearTimeout(t)},[copied]);
 return <main id="top" className={paused?'paused':''}><section className="hero relative flex flex-col overflow-x-clip" aria-label="Introducing Kushal Sethia"><FadeIn y={-20} paused={paused}><nav className="nav flex items-center justify-between" aria-label="Main navigation"><a href="#about">About</a><a href="#projects">Projects</a><a href="#edu">Education</a><a href={c.resume} target="_blank" rel="noopener">Résumé</a><a href={c.linkedin} target="_blank" rel="noopener">LinkedIn</a><button className="motion-toggle" onClick={()=>setManual(!manual)} aria-label={paused?'Enable motion':'Pause motion'} aria-pressed={paused} disabled={!!reduced} title={reduced?'Reduced motion follows your device setting':undefined}>{paused?<Play size={14}/>:<Pause size={14}/>}<span>{paused?'Motion off':'Motion on'}</span></button></nav></FadeIn>
 <FadeIn delay={.15} y={40} paused={paused} className="heading-wrap"><h1 className="hero-heading">{c.headline}</h1></FadeIn>
 <div className="portrait-anchor"><FadeIn delay={.6} y={30} paused={paused}><Magnet paused={paused}>{failed?<div className="image-error">Portrait could not load. Please refresh.</div>:<img className="portrait" src={c.portrait} alt={c.portraitAlt} fetchPriority="high" onError={()=>setFailed(true)}/>}</Magnet></FadeIn></div>
 <div className="hero-bottom"><FadeIn delay={.35} y={20} paused={paused} className="intro-block"><p className="intro">{c.intro}</p><p className="disciplines">{c.disciplines.map((d,i)=><React.Fragment key={d}>{i>0&&<span aria-hidden="true"> / </span>}{d}</React.Fragment>)}</p></FadeIn><FadeIn delay={.5} y={20} paused={paused} className="contact-block"><a className="contact-button" href={'mailto:'+c.email}>Let’s talk</a><button className="copy-email" onClick={async()=>{try{await navigator.clipboard.writeText(c.email);setCopied(true)}catch{window.location.href='mailto:'+c.email}}}>{copied?<Check size={14}/>:<Copy size={14}/>}<span aria-live="polite">{copied?'Email copied':'Copy email'}</span></button></FadeIn></div>
 </section><Marquee paused={paused}/><About paused={paused}/><Value paused={paused}/><Projects paused={paused}/><Education paused={paused}/><CameraRoll paused={paused}/><PressAKey paused={paused}/></main>
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
