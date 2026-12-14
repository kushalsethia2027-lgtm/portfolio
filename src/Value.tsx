import {useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Maximize2,Minimize2,RotateCcw} from 'lucide-react';
import {boardroomSlides} from './boardroomContent';
import BoardroomGraphic from './BoardroomGraphic';
import {scrollToPosition} from './smoothScroll';
import './boardroom.css';

export function Value({paused}:{paused:boolean}) {
 const [active,setActive]=useState(0),[expanded,setExpanded]=useState(false),[replay,setReplay]=useState(0),[visible,setVisible]=useState(false);
 const root=useRef<HTMLElement>(null);const slide=boardroomSlides[active];
 useEffect(()=>{const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:'100px'});if(root.current)observer.observe(root.current);return()=>observer.disconnect()},[]);
 const select=(i:number)=>{setActive(i);setExpanded(false);setReplay(n=>n+1)};
 const contact=(event:React.MouseEvent<HTMLAnchorElement>)=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;const target=document.getElementById('contact');if(target){event.preventDefault();scrollToPosition(window.scrollY+target.getBoundingClientRect().top,paused)}};
 return <section ref={root} id="value" className={'boardroom-section'+(paused?' boardroom-still':'')} aria-labelledby="boardroom-heading">
  <header className="boardroom-heading"><p>FIVE CAPABILITIES. ONE SEAT AT YOUR TABLE.</p><h2 id="boardroom-heading">WHAT I BRING <br/>TO THE TABLE<span>.</span></h2><div>Select a seat. See what I bring.</div></header>
  <div className={'boardroom-stage'+(expanded?' boardroom-expanded':'')}>
   <img className="boardroom-room" src="/assets/boardroom/room.webp" width="1586" height="992" alt="The walnut boardroom table, five capability chairs and your sixth chair at the near end" loading="lazy" decoding="async"/>
   <div className="boardroom-mobile-projection" aria-hidden="true"><span>0{active+1} / 05</span><strong>{slide.label}</strong><img src={'/assets/boardroom/'+slide.id+'.webp'} alt="" width="64" height="64"/></div>
   <div className="boardroom-screen-shell"><article id="boardroom-screen" className="boardroom-screen" aria-labelledby="boardroom-slide-title">
    <header><span className="boardroom-slide-index">0{active+1} / 05</span><span>{slide.label}</span><button type="button" className="boardroom-expand" onClick={()=>setExpanded(v=>!v)} aria-label={expanded?'Reduce projector screen':'Enlarge projector screen'} aria-expanded={expanded}>{expanded?<Minimize2 size={14}/>:<Maximize2 size={14}/>}</button></header>
    <div className="boardroom-slide-body"><div className="boardroom-slide-copy"><h3 id="boardroom-slide-title">{slide.headline}</h3><p>{slide.body}</p><span className="boardroom-evidence">{slide.source}</span></div><BoardroomGraphic kind={slide.id} alt={slide.alt} paused={paused} visible={visible} replay={replay}/></div>
    <div className="boardroom-metrics" style={{'--metric-count':slide.metrics.length} as React.CSSProperties}>{slide.metrics.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
    <footer><span>KUSHAL SETHIA</span><button type="button" className="boardroom-story" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded}>{expanded?'Back to the room':'Read the full story'} <ArrowUpRight size={12}/></button><button type="button" onClick={()=>setReplay(n=>n+1)} disabled={paused} aria-label="Replay capability graphic"><RotateCcw size={12}/> Replay</button></footer>
   </article></div>
   <div className="boardroom-seats" role="group" aria-label="Choose a boardroom chair">{boardroomSlides.map((item,i)=><button type="button" key={item.id} className={'boardroom-seat'+(active===i?' selected':'')} style={{left:item.seat.x+'%',top:item.seat.y+'%'}} onClick={()=>select(i)} aria-pressed={active===i} aria-controls="boardroom-screen" aria-label={'Chair '+(i+1)+': '+item.label}><span className="boardroom-seat-number">0{i+1}</span><span className="boardroom-seat-name">{item.label}</span></button>)}</div>
   <a className="boardroom-your-seat" href="#contact" onClick={contact}><span>YOUR SEAT</span><strong>Pull up a chair. <br/>Let’s talk. <ArrowUpRight size={16}/></strong></a>
   <div className="boardroom-selector" role="group" aria-label="Projector slide selection">{boardroomSlides.map((item,i)=><button type="button" key={item.id} onClick={()=>select(i)} aria-pressed={active===i} aria-controls="boardroom-screen"><img src={'/assets/boardroom/'+item.id+'.webp'} alt="" width="64" height="64" loading="lazy" decoding="async"/><span><small>0{i+1}</small>{item.short}</span></button>)}</div>
  </div><p className="boardroom-mobile-hint">Tap a chair or choose a capability to change the screen.</p>
  <span className="boardroom-announcement" aria-live="polite">{slide.label}: {slide.headline}</span>
 </section>
}
