import {useEffect,useRef,useState} from 'react';
import type {BoardroomScene} from './boardroomScene';
export default function BoardroomGraphic({kind,alt,paused,visible,replay}:{kind:string;alt:string;paused:boolean;visible:boolean;replay:number}) {
 const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{const media=window.matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setReduced(media.matches);media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[]);
 const host=useRef<HTMLDivElement>(null),scene=useRef<BoardroomScene|null>(null);const [ready,setReady]=useState(false);
 useEffect(()=>{let cancelled=false;setReady(false);if(!visible||paused||reduced)return;
  import('./boardroomScene').then(({mountBoardroomScene})=>{if(cancelled||!host.current)return;try{scene.current=mountBoardroomScene(host.current,kind);setReady(true)}catch{setReady(false)}}).catch(()=>setReady(false));
  return()=>{cancelled=true;scene.current?.dispose();scene.current=null};
 },[kind,visible,paused,reduced,replay]);
 return <figure className="boardroom-graphic" role="img" aria-label={alt}><img src={'/assets/boardroom/'+kind+'.webp'} width="640" height="640" alt="" decoding="async" style={{opacity:ready?0:1}}/><div ref={host} className="boardroom-canvas" aria-hidden="true" style={{opacity:ready?1:0}}/></figure>
}
