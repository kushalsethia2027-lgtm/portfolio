import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export function mount(host,i,paused){
 const r=new T.WebGLRenderer({alpha:true,antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,2));host.appendChild(r.domElement);
 const s=new T.Scene(),c=new T.PerspectiveCamera(38,1,.1,100);c.position.set(0,1,12);c.lookAt(0,0,0);
 const pm=new T.PMREMGenerator(r),room=new RoomEnvironment(),env=pm.fromScene(room);s.environment=env.texture;room.dispose();pm.dispose();
 s.add(new T.HemisphereLight(0xffffff,0x102040,2));const l=new T.PointLight(0x408cff,40);l.position.set(2,3,3);s.add(l);
 const chrome=new T.MeshPhysicalMaterial({color:0xc9ccd3,metalness:.9,roughness:.23,clearcoat:1});
 const blue=new T.MeshStandardMaterial({color:0x194cff,emissive:0x194cff,emissiveIntensity:.6,metalness:.7,roughness:.3});
 const dark=new T.MeshStandardMaterial({color:0x252b35,roughness:.7,metalness:.3});
 const objects=[];const mesh=(g,m,x,y)=>{const o=new T.Mesh(g,m);o.position.set(x,y,0);s.add(o);return o};
 let clock,cube,scan;
 if(i===1)for(let n=0;n<100;n++)objects.push(mesh(new T.SphereGeometry(.13,20,16),dark,(n%10-4.5)*.49,(4.5-Math.floor(n/10))*.38));
 if(i===2){for(let n=0;n<20;n++)objects.push(mesh(new T.BoxGeometry(.3,.2,.2),chrome,-3+(n%5)*.45,1-Math.floor(n/5)*.55));for(let n=0;n<12;n++){let a=n/12*Math.PI*2;objects.push(mesh(new T.BoxGeometry(.12,.33,.15),n<8?blue:chrome,1.7+Math.sin(a)*1.2,Math.cos(a)*1.2));}clock=mesh(new T.BoxGeometry(.06,.8,.08),chrome,1.7,.35);}
 if(i===3){for(let n=0;n<15;n++){const h=.4+(n%4)*.27;objects.push(mesh(new T.BoxGeometry(.25,h,.3),n%3?blue:chrome,-3.2+n*.45,-.5+h/2));}for(let n=0;n<11;n++)mesh(new T.BoxGeometry(.28,.22,.12),dark,-2.5+n*.5,-1.3);scan=mesh(new T.TorusGeometry(.5,.045,12,48),chrome,-2,0.6);}
 if(i===4){mesh(new T.TorusGeometry(1.35,.035,12,96),blue,-1.7,0).scale.y=.72;cube=mesh(new T.BoxGeometry(.4,.4,.4),chrome,-1.7,0);mesh(new T.TorusGeometry(1.1,.10,12,80),dark,1.9,0);const arc=mesh(new T.TorusGeometry(1.1,.105,12,80,Math.PI*2*.42),blue,1.9,0);arc.rotation.z=Math.PI/2;}
 let t=0,last=0,raf=0,visible=true;
 function draw(now){raf=0;if(document.hidden||!visible)return;t+=last?Math.min((now-last)/1000,.05):0;last=now;const p=paused?1:Math.min(t/3,1);
 if(i===1)objects.forEach((o,n)=>{o.material=n<Math.floor(p*45)?chrome:dark;o.position.z=n<Math.floor(p*45)?.12:0});
 if(i===2)objects.slice(0,20).forEach((o,n)=>{o.scale.setScalar(n%2?Math.max(.001,1-p):1);});
 if(i===3){objects.forEach(o=>o.scale.y=Math.max(.001,p));scan.position.x=paused?1:Math.sin(t*.7)*2.4;}
 if(cube){const a=paused?Math.PI*2:t*.9;cube.position.set(-1.7+Math.cos(a)*1.35,Math.sin(a)*.97,0);cube.rotation.set(a*.3,a*.4,0);}
 r.render(s,c);if(!paused)raf=requestAnimationFrame(draw);
 }
 function resume(){cancelAnimationFrame(raf);last=0;if(visible&&!document.hidden)raf=requestAnimationFrame(draw);}
 const ro=new ResizeObserver(()=>{r.setSize(host.clientWidth,host.clientHeight,false);c.aspect=host.clientWidth/host.clientHeight;c.updateProjectionMatrix();resume()});ro.observe(host);
 const io=new IntersectionObserver(e=>{visible=e[0].isIntersecting;resume()});io.observe(host);document.addEventListener('visibilitychange',resume);resume();
 return()=>{cancelAnimationFrame(raf);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',resume);s.traverse(o=>o.geometry?.dispose());[chrome,blue,dark].forEach(m=>m.dispose());env.dispose();r.dispose();r.forceContextLoss();r.domElement.remove()};
}
