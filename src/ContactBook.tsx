import {useEffect,useRef,useState} from 'react';
import './contactBook.css';
export default function ContactBook({paused}:{paused:boolean}){
 const ref=useRef<HTMLElement>(null);const [time,setTime]=useState(paused?6:0);
 useEffect(()=>{if(paused){setTime(6);return}let raf=0,last=0,t=0,visible=true;const tick=(now:number)=>{if(!document.hidden&&visible){t=Math.min(6,t+(last?(now-last)*1.5/1000:0));setTime(t)}last=now;if(t<6)raf=requestAnimationFrame(tick)};const observer=new IntersectionObserver(e=>{visible=e[0].isIntersecting});if(ref.current)observer.observe(ref.current);raf=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(raf);observer.disconnect()}},[paused]);
 const progress=Math.min(1,Math.max(0,(time-1.2)/2.5)),count=Math.floor(45*Math.min(1,Math.max(0,(time-4)/1.2)));
 return <figure ref={ref} className="contact-scene" aria-label="An old contact book comes to life: 45 percent of dormant accounts reactivated, generating over eight million dollars.">
 <header>OLD CONTACTS.<br/><b>NEW CONVERSATIONS.</b></header>
 <div className="contact-composition"><div className="book-wrap"><div className="contact-book" style={{transform:`perspective(900px) rotateX(${18*(1-Math.min(1,time))}deg) rotateZ(-5deg)`,opacity:Math.min(1,time*2)}}>
 {[0,1].map(page=><div className="contact-page" key={page}><div className="page-heading">{page===0?'RELATIONSHIPS':'RECONNECTED'}</div><div className="contact-entries">{Array.from({length:50},(_,j)=>{const n=page*50+j;const active=n<45&&n<Math.floor(progress*45);return <div key={j} className={'contact-entry '+(active?'is-active':'')}><svg viewBox="0 0 16 18" aria-hidden="true"><circle cx="8" cy="5" r="3"/><path d="M2 16v-2a6 6 0 0 1 12 0v2Z"/></svg><span><i/><i/></span></div>})}</div></div>)}
 <div className="book-spine"/>{progress>0&&progress<1&&<div className="book-signal" style={{left:`${progress*95}%`}}/>}
 </div><p>Inactive for 2–3 years</p></div>
 <div className="book-results" style={{opacity:time>=4?1:0}}><strong>{count}%</strong><span>reactivated</span><div className={time>=5.2?'revenue-visible':''}><b>$8M+</b><span>generated</span></div></div></div>
 </figure>
}
