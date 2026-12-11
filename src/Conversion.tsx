import {useEffect,useRef,useState} from 'react';
import './conversion.css';
export default function Conversion({paused}:{paused:boolean}){
 const root=useRef<HTMLElement>(null);const [time,setTime]=useState(0);const [replay,setReplay]=useState(0);
 useEffect(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)');let frame=0,last=0,t=0,visible=true;const tick=(now:number)=>{if(paused||reduced.matches){setTime(6);return}if(visible&&!document.hidden)t=Math.min(6,t+(last?(now-last)*1.5/1000:0));last=now;setTime(t);if(t<6)frame=requestAnimationFrame(tick)};const observer=new IntersectionObserver(e=>{visible=e[0].isIntersecting});if(root.current)observer.observe(root.current);frame=requestAnimationFrame(tick);return()=>{cancelAnimationFrame(frame);observer.disconnect()}},[paused,replay]);
 const progress=Math.max(0,Math.min(1,(time-.7)/2.8));const count=Math.max(0,Math.min(1,(time-4.4)/1.2));
 return <figure ref={root} className="revenue-scene" aria-label="A tax-credit opportunity travels through Qualification, Cross-functional GTM and Execution, delivering over thirty million dollars in revenue.">
 <div className="revenue-stage"><div className="revenue-folder"><div className="folder-paper"><b>%</b><i/><i/></div><div className="folder-cover"/><span>Tax-credit<br/>opportunity</span></div>
 <div className="revenue-route"><div className="revenue-rail"/><div className="revenue-ball" style={{'--travel':`${progress*100}%`,opacity:time>.5?1:0} as React.CSSProperties}/>{['Qualification','Cross-functional GTM','Execution'].map((label,i)=><div className={'revenue-stop '+(progress>=(i+1)/3?'arrived':'')} key={label} style={{'--stop':`${(i+1)*28}%`} as React.CSSProperties}><i/><span>{label}</span></div>)}</div>
 <div className="revenue-finish"><div className="revenue-columns" aria-hidden="true">{[0,1,2].map(i=><i key={i} style={{height:`${55+i*34}px`,transform:`scaleY(${Math.max(0,Math.min(1,(time-3.5-i*.2)/.6))})`}}/>)}</div><div className="revenue-total" style={{opacity:time>=4.4?1:0}}><strong>${Math.round(count*30)}M{count===1?'+':''}</strong><span>in revenue</span></div></div></div>
 <figcaption><span>OPPORTUNITY INTO IMPACT</span><button onClick={()=>setReplay(r=>r+1)} aria-label="Replay revenue animation">Replay</button></figcaption></figure>
}
