import * as T from 'three';
import {gsap} from 'gsap';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {frameAt,TIMING} from './conversionSequence.js';
export function mount(host,paused,update){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;host.appendChild(renderer.domElement);
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,4,-4,.1,100);camera.position.set(0,3,14);camera.lookAt(0,.5,0);
 const composer=new EffectComposer(renderer);composer.addPass(new RenderPass(scene,camera));composer.addPass(new UnrealBloomPass(new T.Vector2(1,1),.2,.4,1));composer.addPass(new OutputPass());
 const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment(),env=pm.fromScene(room,.04);scene.environment=env.texture;room.dispose();pm.dispose();
 const chrome=new T.MeshPhysicalMaterial({color:0xc9ccd3,metalness:1,roughness:.16,clearcoat:1});
 const glass=new T.MeshPhysicalMaterial({color:0x777080,metalness:.45,roughness:.25,transmission:.35,thickness:.4,clearcoat:1,envMapIntensity:.45});
 // No environment-lit floor: a CSS ground glow provides a soft reflection without a bright horizon.
 scene.add(new T.HemisphereLight(0xffffff,0x171020,1.1));const key=new T.DirectionalLight(0xffffff,2);key.position.set(-3,6,5);scene.add(key);for(const [x,c] of [[-2,0x194cff],[3,0x60a5fa]]){const l=new T.PointLight(c,35,15);l.position.set(x,2,2);scene.add(l);}
 const rings=[];[-2.4,-.1,2.1].forEach((x,i)=>{const ring=new T.Mesh(new T.TorusGeometry(.69,.09,16,64),glass);ring.rotation.y=.95;ring.position.set(x,.1,0);ring.scale.set(1.14,1.54,1.14);scene.add(ring);const glow=new T.Mesh(new T.TorusGeometry(.7,.017,8,64),new T.MeshBasicMaterial({color:i===1?0x409cff:0x194cff,transparent:true,opacity:.12}));glow.rotation.copy(ring.rotation);glow.position.copy(ring.position);glow.scale.copy(ring.scale);scene.add(glow);
rings.push({glow});});
 const sphere=new T.Mesh(new T.SphereGeometry(.225,32,24),chrome);scene.add(sphere);
 // The curve and all skyline lines share a single progress clock.
 const point=p=>new T.Vector3(2.25+3*p,.1+.18*p+1.72*p*p,0);
 const points=Array.from({length:241},(_,i)=>point(i/240));
 const curvePath=new T.CatmullRomCurve3(points);
 const curveGeo=new T.TubeGeometry(curvePath,240,.024,8,false);
 const curve=new T.Mesh(curveGeo,new T.MeshBasicMaterial({color:0x60a5fa}));scene.add(curve);
 const ribbonPos=[];for(let i=0;i<240;i++){const a=points[i],b=points[i+1];ribbonPos.push(a.x,-1.5,0,a.x,a.y,0,b.x,b.y,0,a.x,-1.5,0,b.x,b.y,0,b.x,-1.5,0);}
 const ribbonGeo=new T.BufferGeometry();ribbonGeo.setAttribute('position',new T.Float32BufferAttribute(ribbonPos,3));const ribbon=new T.Mesh(ribbonGeo,new T.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.10,side:T.DoubleSide,depthWrite:false}));ribbon.position.z=-.03;scene.add(ribbon);
 const skyline=Array.from({length:28},(_,i)=>{const p=i/27,q=point(p),h=q.y+1.5;const material=new T.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.3+.7*p*p});const line=new T.Mesh(new T.CylinderGeometry(.009,.009,1,5),material);line.position.x=q.x;scene.add(line);const reflection=new T.Mesh(new T.CylinderGeometry(.009,.009,1,5),new T.MeshBasicMaterial({color:0x60a5fa,transparent:true,opacity:.045+.045*p,depthWrite:false}));reflection.rotation.x=Math.PI/2;reflection.position.set(q.x,-1.485,.2);scene.add(reflection);return {line,reflection,h};});
 const sparks=Array.from({length:18},(_,i)=>{const m=new T.Mesh(new T.SphereGeometry(.018,6,4),new T.MeshBasicMaterial({color:i%2?0x409cff:0xc9ccd3}));scene.add(m);return m;});
 const clock={time:0};const timeline=gsap.timeline({paused:true}).addLabel('enter',0).to(clock,{time:TIMING.end,duration:TIMING.end,ease:'none'},'enter');
 let raf=0,elapsed=0,last=0,visible=true;
 function render(dt){elapsed+=dt;timeline.time(paused?TIMING.end:Math.min(elapsed,TIMING.end));const f=frameAt(clock.time);update(f.card,f.count,f.plaque);
  sphere.visible=f.sphere;sphere.position.set(-4.35+6.6*f.flight,.1,0);sphere.scale.setScalar(Math.min(1,Math.max(.01,(clock.time-.6)/.25)));sphere.rotation.z=-f.flight*10;if(f.curve>0)sphere.position.copy(point(f.curve));
  rings.forEach(({glow})=>{glow.material.opacity=.55;});
  sparks.forEach((s,i)=>{const p=Math.max(0,Math.min(1,(clock.time-.6)/.45));s.visible=clock.time>=.6&&p<1;const a=i*2.4;s.position.set(-4.35+Math.cos(a)*.45*(1-p),.3+Math.sin(a)*.55*(1-p),Math.sin(i)*.3*(1-p));});
  curve.visible=ribbon.visible=f.curve>0;curveGeo.setDrawRange(0,Math.floor(f.curve*240)*48);ribbonGeo.setDrawRange(0,Math.floor(f.curve*240)*6);
  skyline.forEach(({line,reflection,h},i)=>{const growth=f.lines[i];line.visible=reflection.visible=growth>0;line.scale.y=Math.max(.001,h*growth);line.position.y=-1.5+h*growth/2;reflection.scale.y=Math.max(.001,h*growth*.35);reflection.position.z=.1+h*growth*.175;});
  if(!paused){camera.position.x=Math.sin(elapsed*.25)*.035;camera.lookAt(0,.5,0);}composer.render();
 }
 const resize=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);composer.setSize(w,h);const vertical=12*h/w;camera.top=vertical/2;camera.bottom=-vertical/2;camera.updateProjectionMatrix();render(0);};
 function tick(now){raf=0;if(!visible||document.hidden)return;const dt=last?Math.min((now-last)/1000,.05):0;last=now;render(dt);if(!paused)raf=requestAnimationFrame(tick);}
 function resume(){cancelAnimationFrame(raf);last=0;if(visible&&!document.hidden)raf=requestAnimationFrame(tick);}
 const observer=new IntersectionObserver(e=>{visible=e[0].isIntersecting;resume();});observer.observe(host);document.addEventListener('visibilitychange',resume);const ro=new ResizeObserver(resize);ro.observe(host);resize();resume();
 return()=>{timeline.kill();cancelAnimationFrame(raf);observer.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',resume);const geometries=new Set(),materials=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material);});geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());env.dispose();composer.passes.forEach(p=>p.dispose?.());composer.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();};
}
