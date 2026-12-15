import {useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {setSmoothScroll} from './smoothScroll';
import {education} from './education';
import './education.css';
gsap.registerPlugin(ScrollTrigger);
export function Education({paused}:{paused:boolean}){
 const root=useRef<HTMLElement>(null);
 useLayoutEffect(()=>{
  if(!root.current)return;
  if(paused)return;
  const lenis=new Lenis({autoRaf:false,anchors:true,lerp:0.16});
  setSmoothScroll(lenis);
  const tick=(t:number)=>lenis.raf(t*1000);
  lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(tick);
  // Touch scrolling remains native; keep ScrollTrigger synced to it directly.
  const update=()=>ScrollTrigger.update();
  window.addEventListener('scroll',update,{passive:true});
  let refreshFrame=0,disposed=false;
  const refresh=()=>{cancelAnimationFrame(refreshFrame);refreshFrame=requestAnimationFrame(()=>{if(!disposed){lenis.resize();ScrollTrigger.refresh();}});};
  const resizeObserver=new ResizeObserver(refresh);
  resizeObserver.observe(document.body);
  window.addEventListener('orientationchange',refresh);
  document.fonts.ready.then(()=>{if(!disposed)refresh();});
  return()=>{disposed=true;cancelAnimationFrame(refreshFrame);resizeObserver.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('orientationchange',refresh);gsap.ticker.remove(tick);setSmoothScroll(null);lenis.destroy();};
 },[paused]);
 return <section ref={root} id="edu" className={'education-section'+(paused?' edu-still':'')} aria-labelledby="edu-heading"><EducationPath paused={paused}/></section>;
}
function EducationPath({paused}:{paused:boolean}){
 const viewport=useRef<HTMLDivElement>(null),track=useRef<HTMLDivElement>(null);
 useLayoutEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const ctx=gsap.context(()=>{const distance=()=>Math.max(0,track.current!.scrollWidth-viewport.current!.clientWidth);const timeline=gsap.timeline({scrollTrigger:{trigger:viewport.current,start:'top top',end:()=>'+='+Math.max(1600,distance()*1.3),pin:true,scrub:.7,invalidateOnRefresh:true}});timeline.to(track.current,{x:()=>-distance(),ease:'none',duration:1},0);timeline.fromTo('.edu-path-reveal',{strokeDashoffset:1},{strokeDashoffset:0,ease:'none',duration:1},0);timeline.to('.edu-stop-dot',{backgroundColor:'#a878ed',borderColor:'#a878ed',stagger:{each:.25},duration:.01},0);},viewport);return()=>ctx.revert()},[paused]);
 return <div className="edu-viewport" ref={viewport}><header className="edu-heading"><div><span className="edu-eyebrow">THE LEARNING JOURNEY</span><h2 id="edu-heading">Where I picked it up<span>.</span></h2></div><p>Four chapters. Still learning.<span>Scroll to follow the path →</span></p></header><div className="edu-track-window"><div ref={track} className="edu-horizontal-track"><svg className="edu-path" viewBox="0 0 1800 160" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="edu-progress-mask" maskUnits="userSpaceOnUse" x="-20" y="-100" width="1840" height="360"><path className="edu-path-reveal" pathLength="1" d="M 80 80 C 230 -20 380 -20 530 80 S 830 180 980 80 S 1280 -20 1430 80 L 1720 80"/></mask></defs><path d="M 80 80 C 230 -20 380 -20 530 80 S 830 180 980 80 S 1280 -20 1430 80 L 1720 80"/><path className="edu-path-progress" mask="url(#edu-progress-mask)" d="M 80 80 C 230 -20 380 -20 530 80 S 830 180 980 80 S 1280 -20 1430 80 L 1720 80"/></svg><ol className="edu-stops">{[...education].reverse().map((e,i)=><li className="edu-stop" key={e.title}><div className="edu-stop-marker"><span className="edu-stop-dot"/><span className="edu-stop-number">0{i+1}</span><span className="edu-year">{e.year.replace(' →',' — PRESENT')}</span></div><article><div className="edu-school-logo">{e.logo&&<img src={e.logo} alt="" onError={event=>{event.currentTarget.style.display='none'}}/>}</div><h3>{e.title}<span>{e.place}</span></h3><p>{e.programme}</p><ul>{e.pointers.map(p=><li key={p}><span aria-hidden="true">✦</span>{p}</li>)}</ul></article></li>)}</ol></div></div></div>;
}
