import {useEffect,useRef} from 'react';
import {lifePhotos} from './lifePhotos';
import './closingSections.css';

export function CameraRoll({paused}:{paused:boolean}){
 const root=useRef<HTMLElement>(null);
 useEffect(()=>{
  const videos=Array.from(root.current?.querySelectorAll<HTMLVideoElement>('video')||[]);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{const video=entry.target as HTMLVideoElement;if(entry.isIntersecting&&!paused&&!reduced)void video.play().catch(()=>{});else video.pause();}),{threshold:.15});
  videos.forEach(video=>observer.observe(video));return()=>{observer.disconnect();videos.forEach(video=>video.pause());};
 },[paused]);
 return <section ref={root} id="life" className="camera-roll closing-section roll-gallery"><header><h2>From my camera roll</h2><p>Little moments, big memories.</p></header><div className="roll-gallery-grid">{lifePhotos.map((p,i)=><figure className="polaroid roll-gallery-card" key={p.src} style={{'--rotation':p.rotation+'deg','--card-width':'270px'} as React.CSSProperties}><div className="polaroid-photo">{p.video?<video src={p.src} aria-label={p.alt} muted loop playsInline preload="metadata"/>:<img src={p.src} alt={p.alt} width="320" height="320" loading="lazy" decoding="async"/>}</div><figcaption className={p.caption.length > 45 ? "caption-long" : undefined}>{p.caption}</figcaption></figure>)}</div></section>;
}
