import {useEffect,useLayoutEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import {lifePhotos} from './lifePhotos';
import './closingSections.css';

export function CameraRoll({paused}:{paused:boolean}){
 const root=useRef<HTMLElement>(null);
 useLayoutEffect(()=>{
  if(paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !root.current)return;
  const section=root.current, panel=section.querySelector<HTMLElement>('.roll-gallery-viewport')!, grid=section.querySelector<HTMLElement>('.roll-gallery-grid')!;
  const travel=()=>Math.max(0,grid.scrollWidth-panel.clientWidth);
  const ctx=gsap.context(()=>{gsap.fromTo(grid,{x:()=>-travel()},{x:0,ease:'none',scrollTrigger:{trigger:section,start:'top top',end:()=>'+='+Math.max(window.innerHeight*2,travel()*2),pin:true,scrub:true,invalidateOnRefresh:true}});},section);
  return()=>ctx.revert();
 },[paused]);
 useEffect(()=>{
  const videos=Array.from(root.current?.querySelectorAll<HTMLVideoElement>('video')||[]);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{const video=entry.target as HTMLVideoElement;if(entry.isIntersecting&&!paused&&!reduced)void video.play().catch(()=>{});else video.pause();}),{threshold:.15});
  videos.forEach(video=>observer.observe(video));return()=>{observer.disconnect();videos.forEach(video=>video.pause());};
 },[paused]);
 return <section ref={root} id="life" className={'camera-roll closing-section roll-gallery'+(paused?' gallery-static':'')}><header><h2>From my camera roll</h2><p>Scroll to explore the memories.</p></header><div className="roll-gallery-viewport"><div className="roll-gallery-grid">{lifePhotos.map((p,i)=><figure className="polaroid roll-gallery-card" key={p.src} style={{'--rotation':p.rotation+'deg','--card-width':'270px'} as React.CSSProperties}><div className="polaroid-photo">{p.video?<video src={p.src} aria-label={p.alt} muted loop playsInline preload="metadata"/>:<img src={p.src} alt={p.alt} width="320" height="320" loading="lazy" decoding="async"/>}</div><figcaption className={p.caption.length > 45 ? "caption-long" : undefined}>{p.caption.includes('🇺🇸') ? <>{p.caption.replace('🇺🇸', '').trim()} <img className="caption-flag" src="/assets/camera-roll/us-flag.svg" alt="United States flag" /></> : p.caption}</figcaption></figure>)}</div></div></section>;
}
