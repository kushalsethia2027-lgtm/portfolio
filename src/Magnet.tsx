import {useEffect,useRef} from 'react';
import {motion,useMotionValue,useSpring} from 'framer-motion';
import type {ReactNode} from 'react';
export function Magnet({children,paused}:{children:ReactNode,paused:boolean}){
 const ref=useRef<HTMLDivElement>(null);const px=useMotionValue(0),py=useMotionValue(0);
 const x=useSpring(px,{stiffness:100,damping:20}),y=useSpring(py,{stiffness:100,damping:20});
 useEffect(()=>{const reset=()=>{px.set(0);py.set(0)};if(paused){reset();x.jump(0);y.jump(0);return;}const move=(e:PointerEvent)=>{if(document.hidden)return;const r=ref.current?.getBoundingClientRect();if(!r)return;const dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;const active=Math.abs(dx)<r.width/2+150&&Math.abs(dy)<r.height/2+150;px.set(active?Math.max(-24,Math.min(24,dx/12)):0);py.set(active?Math.max(-18,Math.min(18,dy/12)):0)};window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',reset);document.addEventListener('visibilitychange',reset);return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset);document.removeEventListener('visibilitychange',reset)}},[paused,px,py,x,y]);
 return <div ref={ref} className="magnet-boundary"><motion.div style={{x,y}}>{children}</motion.div></div>
}
