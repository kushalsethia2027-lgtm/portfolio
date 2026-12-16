import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {Draggable} from 'gsap/Draggable';
import {Camera} from 'lucide-react';
import {lifePhotos} from './lifePhotos';
import {scrollToPosition} from './smoothScroll';
import './closingSections.css';
gsap.registerPlugin(ScrollTrigger,Draggable);
export function CameraRoll({paused}:{paused:boolean}){
 const root=useRef<HTMLElement>(null),zoomAction=useRef<(z:number)=>void>(()=>{});const [zoom,setZoom]=useState(100);
 useEffect(()=>{
  const videos=Array.from(root.current?.querySelectorAll<HTMLVideoElement>('video')||[]);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{const video=entry.target as HTMLVideoElement;if(entry.isIntersecting&&!paused&&!reduced)void video.play().catch(()=>{});else video.pause();}),{threshold:.15});
  videos.forEach(video=>observer.observe(video));return()=>{observer.disconnect();videos.forEach(video=>video.pause());};
 },[paused]);
 useLayoutEffect(()=>{
  setZoom(100);if(!root.current||paused)return;
  let drag:Draggable|undefined;
  const ctx=gsap.context(()=>{
   const section=root.current!,view=section.querySelector<HTMLElement>('.roll-view')!,canvas=section.querySelector<HTMLElement>('.roll-canvas')!,dots=section.querySelector('.roll-dots');
   let scale=1,dragging=false,verticalOffset=0;const cards=Array.from(canvas.querySelectorAll<HTMLElement>('.polaroid-position'));const seen=new Set<HTMLElement>();
   const bounds=()=>({minX:Math.min(0,view.clientWidth-canvas.offsetWidth*scale),maxX:0,minY:Math.min(0,view.clientHeight-canvas.offsetHeight*scale),maxY:0});
   const reveal=()=>{const vr=view.getBoundingClientRect();cards.forEach((card,i)=>{const r=card.getBoundingClientRect();if(!seen.has(card)&&r.right>vr.left-100&&r.left<vr.right+100&&r.bottom>vr.top&&r.top<vr.bottom){seen.add(card);const item=card.querySelector('.polaroid-drop');gsap.fromTo(item,{opacity:0,y:-80,rotation:i%2?14:-14},{opacity:1,y:0,rotation:0,duration:.9,delay:(i%3)*.06,ease:'back.out(1.4)',onComplete:()=>{gsap.to(card.querySelector('.polaroid-float'),{y:-3,duration:2.5+(i%3)*.5,ease:'sine.inOut',repeat:-1,yoyo:true});}});}});gsap.set(dots,{x:Number(gsap.getProperty(canvas,'x'))*.85,y:Number(gsap.getProperty(canvas,'y'))*.85});};
   const camera={progress:0};const travel=()=>{if(dragging)return;const b=bounds();gsap.set(canvas,{x:b.minX*camera.progress,y:gsap.utils.clamp(b.minY,0,b.minY*camera.progress+verticalOffset)});drag?.update();reveal();};
   const tween=gsap.fromTo(camera,{progress:0},{progress:1,ease:'none',onUpdate:travel,scrollTrigger:{trigger:section,start:'top top',end:()=>'+='+Math.max(window.innerHeight*4,canvas.offsetWidth-view.clientWidth),pin:true,anticipatePin:0,scrub:.8,onRefresh:()=>{drag?.applyBounds(bounds());travel();}}});
   drag=Draggable.create(canvas,{type:'x',bounds:bounds(),allowNativeTouchScrolling:true,minimumMovement:8,onPress:()=>{dragging=true;tween.scrollTrigger?.getTween()?.pause();},onDrag:()=>{const b=bounds();const p=b.minX?Number(gsap.getProperty(canvas,'x'))/b.minX:0;camera.progress=gsap.utils.clamp(0,1,p);verticalOffset=Number(gsap.getProperty(canvas,'y'))-b.minY*camera.progress;tween.progress(camera.progress);const st=tween.scrollTrigger!;scrollToPosition(st.start+camera.progress*(st.end-st.start),true);tween.scrollTrigger?.update();tween.scrollTrigger?.getTween()?.progress(1);tween.progress(camera.progress);reveal();},onRelease:()=>{dragging=false;tween.scrollTrigger?.getTween()?.progress(1);}})[0];
   zoomAction.current=(z)=>{dragging=true;const next=z/100,old=scale,x=Number(gsap.getProperty(canvas,'x')),y=Number(gsap.getProperty(canvas,'y'));scale=next;const b=bounds();gsap.to(canvas,{scale:next,x:gsap.utils.clamp(b.minX,0,view.clientWidth/2-(view.clientWidth/2-x)*next/old),y:gsap.utils.clamp(b.minY,0,view.clientHeight/2-(view.clientHeight/2-y)*next/old),duration:.5,overwrite:true,ease:'power3.out',onUpdate:reveal,onComplete:()=>{drag?.applyBounds(bounds());drag?.update();const p=b.minX?Number(gsap.getProperty(canvas,'x'))/b.minX:0;camera.progress=p;verticalOffset=Number(gsap.getProperty(canvas,'y'))-b.minY*p;tween.progress(p);dragging=false;const st=tween.scrollTrigger!;scrollToPosition(st.start+p*(st.end-st.start),true);}});};
   reveal();
  },root);
  return()=>{drag?.kill();ctx.revert();zoomAction.current=()=>{};};
 },[paused]);
 return <section ref={root} id="life" className={'camera-roll closing-section'+(paused?' roll-still':'')}><header><h2>From my camera roll</h2><p className="roll-desktop-hint">Scroll to travel, drag to look around.</p><p className="roll-touch-hint">Scroll to travel, swipe sideways to look around.</p></header><div className="roll-view" tabIndex={paused?0:undefined} aria-label="Camera roll"><div className="roll-dots" aria-hidden="true"/><div className="roll-canvas">{lifePhotos.map((p,i)=><div className="polaroid-position" key={i} style={{'--col':p.x,'--row':p.y,'--rotation':p.rotation+'deg','--card-width':p.width+'px'} as React.CSSProperties}><div className="polaroid-drop"><div className="polaroid-float"><figure className="polaroid"><div className="polaroid-photo">{p.src?(p.video?<video src={p.src} aria-label={p.alt} muted loop playsInline preload="metadata"/>:<img src={p.src} alt={p.alt} width="320" height="320" loading="lazy" decoding="async"/>):<div role="img" aria-label={p.alt} className="photo-placeholder"><Camera size={30} strokeWidth={1}/><span>Add photo</span></div>}</div><figcaption>{p.caption}</figcaption></figure></div></div></div>)}</div></div><div className="roll-zoom" aria-label="Photo zoom"><button aria-label="Zoom out" disabled={paused||zoom<=60} onClick={()=>{const n=zoom-20;setZoom(n);zoomAction.current(n);}}>−</button><output aria-live="polite">{zoom}%</output><button aria-label="Zoom in" disabled={paused||zoom>=140} onClick={()=>{const n=zoom+20;setZoom(n);zoomAction.current(n);}}>+</button></div></section>;
}
