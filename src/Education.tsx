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
  const ctx=gsap.context(()=>{
   const list=root.current!.querySelector<HTMLOListElement>('.edu-list')!;
   const viewport=root.current!.querySelector<HTMLElement>('.edu-timeline')!;
   const entries=Array.from(list.querySelectorAll<HTMLElement>('.edu-entry'));
   const route=root.current!.querySelector<SVGPathElement>('.edu-route-fill')!;
   const motion=gsap.matchMedia();
   motion.add('(prefers-reduced-motion: no-preference)',()=>{
    const distance=()=>Math.max(0,list.scrollWidth-viewport.clientWidth);
    if(distance()<1){entries.forEach(el=>el.classList.add('is-active'));gsap.set(route,{strokeDasharray:'none',strokeDashoffset:0});return;}
    const reveals=entries.map(el=>{
     const tl=gsap.timeline({paused:true});
     tl.fromTo(el.querySelector('.edu-logo'),{opacity:.35},{opacity:1,duration:.6,ease:'power3.out'},0)
      .fromTo(el.querySelector('.edu-title'),{y:24},{y:0,duration:.6,ease:'power3.out'},0)
      .fromTo(el.querySelector('.edu-programme'),{y:24},{y:0,duration:.6,ease:'power3.out'},.08)
      .fromTo(el.querySelectorAll('.edu-pointer'),{y:16},{y:0,duration:.6,stagger:.1,ease:'power3.out'},.16)
      .fromTo(el.querySelectorAll('.edu-star'),{scale:0,rotation:90},{scale:1,rotation:0,duration:.6,stagger:.1,ease:'power3.out'},.16)
      .to(el.querySelector('.edu-node'),{scale:1.35,duration:.2},0).to(el.querySelector('.edu-node'),{scale:1,duration:.2},.2);
     return tl;
    });
    const state={progress:0};
    gsap.to(state,{progress:1,ease:'none',onUpdate:()=>{
      const travel=distance()*state.progress;
      gsap.set(list,{x:-travel});
      const lead=Math.min(list.scrollWidth,travel+viewport.clientWidth*.4);
      const length=route.getTotalLength();
      route.style.strokeDasharray=String(length);
      route.style.strokeDashoffset=String(length*(1-state.progress));
      entries.forEach((el,i)=>{const active=lead>=el.offsetLeft+8;if(el.classList.contains('is-active')!==active){el.classList.toggle('is-active',active);active?reveals[i].play():reveals[i].reverse();}});
     },scrollTrigger:{trigger:viewport,start:'top 15%',end:()=>'+='+Math.max(400,distance()*1.5),pin:true,scrub:.6,invalidateOnRefresh:true}});
    return()=>reveals.forEach(t=>t.kill());
   });
   ScrollTrigger.refresh();
  },root);
  return()=>{disposed=true;cancelAnimationFrame(refreshFrame);resizeObserver.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('orientationchange',refresh);ctx.revert();root.current?.querySelectorAll('.is-active').forEach(el=>el.classList.remove('is-active'));gsap.ticker.remove(tick);setSmoothScroll(null);lenis.destroy();};
 },[paused]);
 return <section ref={root} id="edu" className={'education-section'+(paused?' edu-still':'')} aria-labelledby="edu-heading"><div className="edu-inner"><h2 id="edu-heading">Where I<br/>picked it up<span className="edu-period">.</span></h2><div className="edu-timeline"><ol className="edu-list"><svg className="edu-route" viewBox="0 0 2400 120" preserveAspectRatio="none" aria-hidden="true"><path d="M 20 60 C 200 -15 400 135 620 60 S 1000 -15 1220 60 S 1600 135 1820 60 S 2200 -15 2390 60"/><path className="edu-route-fill" d="M 20 60 C 200 -15 400 135 620 60 S 1000 -15 1220 60 S 1600 135 1820 60 S 2200 -15 2390 60"/></svg>{[...education].reverse().map(e=><li className="edu-entry" key={e.title}><i className="edu-node" aria-hidden="true"/><div className="edu-year">{e.year.replace(' →','')}{e.year.includes('→')&&<span className="edu-arrow"> →</span>}</div><div className="edu-body"><div className="edu-logo" aria-hidden="true">{e.logo?<><img src={e.logo} alt="" onError={event=>{event.currentTarget.style.display="none";event.currentTarget.parentElement?.classList.add("edu-logo-fallback");}}/><span className="edu-logo-initials">{e.initials}</span></>:e.initials}</div><h3 className="edu-title">{e.title}<span>{e.place}</span></h3><p className="edu-programme">{e.programme}</p><ul>{e.pointers.map(p=><li className="edu-pointer" key={p}><span className="edu-star" aria-hidden="true">✦</span><span>{p}</span></li>)}</ul></div></li>)}</ol></div></div></section>;
}
