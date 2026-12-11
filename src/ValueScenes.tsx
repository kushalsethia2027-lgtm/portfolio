import {useEffect,useRef,useState} from 'react';
import './valueScenes.css';
const labels=['','45% reactivated · $8M+','50% less repetitive work · 8+ hrs / week','10+ stores · 15+ drivers','₹2.5L+ revenue · 42% gross margin'];
export default function ValueScenes({i,paused}:{i:number,paused:boolean}){
 const ref=useRef<HTMLDivElement>(null);const [fallback,setFallback]=useState(false);
 useEffect(()=>{let stop=()=>{},cancel=false;import('./valueSceneRenderer.js').then(({mount})=>{if(cancel)return;try{stop=mount(ref.current!,i,paused)}catch{setFallback(true)}}).catch(()=>setFallback(true));return()=>{cancel=true;stop()}},[i,paused]);
 return <figure className="value-scene" aria-label={labels[i]}><div ref={ref} aria-hidden="true"/>{fallback&&<svg viewBox="0 0 400 240" aria-hidden="true">{Array.from({length:i===1?100:15},(_,n)=><circle key={n} cx={40+n%10*32} cy={35+Math.floor(n/10)*17} r="5" fill={n<45?'#60a5fa':'#343a46'}/>)}</svg>}<header>{['','WAKING THE DORMANT','TIME GIVEN BACK','THE VARIANCE IS THE CLUE','CUSTOMER-TESTED'][i]}</header><figcaption><strong>{labels[i]}</strong><span>{['','Inactive 2–3 years','From repetitive tasks to time for better work','AOP → performance drivers → Actual','Idea → Product → Customer → Cash → iterate'][i]}</span></figcaption></figure>
}
