import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

// Render only the selected scene, for seven seconds. No global ticker or scroll listeners.
export function mountBoardroomScene(host,kind){
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.setClearColor(0x000000,0);renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.82;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,1,.1,100);camera.position.set(3,2.7,5.6);camera.lookAt(0,1,0);
 const environment=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(renderer),env=pmrem.fromScene(environment,.04);scene.environment=env.texture;scene.environmentIntensity=.75;environment.dispose();pmrem.dispose();
 const silver=new THREE.MeshStandardMaterial({color:0xc7d5e5,metalness:.95,roughness:.22}),blue=new THREE.MeshPhysicalMaterial({color:0x086af7,metalness:.45,roughness:.14,clearcoat:1}),graphite=new THREE.MeshStandardMaterial({color:0x1b2230,metalness:.7,roughness:.35}),glass=new THREE.MeshPhysicalMaterial({color:0x287bff,roughness:.08,transparent:true,opacity:.28,depthWrite:false,side:THREE.DoubleSide}),white=new THREE.MeshStandardMaterial({color:0xe9f3ff,metalness:.35,roughness:.22});
 scene.add(new THREE.HemisphereLight(0xdbe9ff,0x15233f,.35));const key=new THREE.DirectionalLight(0xffffff,2);key.position.set(-3,6,5);scene.add(key);const rim=new THREE.DirectionalLight(0x408bff,1.5);rim.position.set(4,3,-3);scene.add(rim);
 const group=new THREE.Group();scene.add(group);const geometries=[],materials=[silver,blue,graphite,glass,white];
 function mesh(geometry,material,parent=group){geometries.push(geometry);const m=new THREE.Mesh(geometry,material);parent.add(m);return m}
 function box(w,h,d,mat,x=0,y=0,z=0,parent=group){const m=mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(.07,h/5,w/5,d/5)),mat,parent);m.position.set(x,y,z);return m}
 function cylinder(r,h,mat,x=0,y=0,z=0,parent=group){const m=mesh(new THREE.CylinderGeometry(r,r,h,48),mat,parent);m.position.set(x,y,z);return m}
 function tube(points,r,mat,parent=group){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),50,r,8,false),mat,parent)}
 function ring(r,t,mat,parent=group){return mesh(new THREE.TorusGeometry(r,t,12,64),mat,parent)}
 const base=cylinder(1.65,.14,graphite,0,-.12);base.scale.z=.76;const trim=cylinder(1.63,.025,blue,0,-.045);trim.scale.z=.76;
 const anim=[],ease=x=>1-Math.pow(1-THREE.MathUtils.clamp(x,0,1),3);
 if(kind==='growth'){
  [.55,1,1.5,2.1].forEach((h,i)=>{const g=new THREE.Group();g.position.set(-1.05+i*.66,0,0);group.add(g);box(.44,h,.5,blue,0,h/2,0,g);box(.46,.09,.52,silver,0,h,0,g);anim.push(t=>g.scale.y=.1+.9*ease((t-i*.35)/2))});
  const arrow=new THREE.Group();group.add(arrow);tube([[-1.45,.25,.5],[-.7,.65,.65],[.5,1.45,.6],[1.4,2.45,.15]],.055,blue,arrow);const head=mesh(new THREE.ConeGeometry(.16,.42,3),blue,arrow);head.position.set(1.43,2.48,.15);head.rotation.z=-.45;anim.push(t=>arrow.scale.setScalar(.85+.15*ease((t-1)/2)));
 }else if(kind==='analytics'){
  box(2.7,.1,1.1,graphite,0,.02,0);[.55,.9,1.55,.7,1.2].forEach((h,i)=>box(.34,h,.38,i===2?blue:silver,-1.04+i*.52,h/2+.1,-.2));const lens=new THREE.Group();group.add(lens);lens.position.set(.2,1.2,.8);ring(.69,.075,silver,lens);mesh(new THREE.CircleGeometry(.64,64),glass,lens).position.z=.015;const handle=box(.13,.85,.13,silver,.56,-.74,0,lens);handle.rotation.z=.65;const lit=new THREE.PointLight(0x4ca6ff,6,2);lens.add(lit);lit.position.z=-.1;anim.push(t=>{lens.position.x=-1+1.2*ease(t/4);lens.rotation.z=.06*Math.sin(Math.min(t,4)*Math.PI/4)});
 }else if(kind==='process'){
  base.scale.set(1.2,1,.7);trim.scale.set(1.2,1,.7);box(3.3,.2,.8,silver,0,.25,0);box(3.2,.08,.66,graphite,0,.39,0);for(let i=0;i<17;i++)box(.035,.02,.63,silver,-1.5+i*.185,.445,0);box(.17,1.25,.7,silver,-.35,.98,0);box(.17,1.25,.7,silver,.35,.98,0);box(.87,.17,.7,blue,0,1.6,0);box(.6,1.1,.025,glass,0,.98,-.36);const units=[];for(let i=0;i<6;i++)units.push(box(.26,.28,.3,silver,-1.4+i*.5,.62,0));anim.push(t=>units.forEach((u,i)=>{const x=-1.5+((i*.52+Math.min(t,6)*.38)%3.1);u.position.x=x;u.material=x>.15?blue:silver}));
 }else if(kind==='execution'){
  const gears=[];function gear(radius,teeth,mat,x,y){const shape=new THREE.Shape();for(let i=0;i<teeth*4;i++){const a=i/(teeth*4)*Math.PI*2,r=(i%4===1||i%4===2)?radius:radius*.82;const xx=Math.cos(a)*r,yy=Math.sin(a)*r;i?shape.lineTo(xx,yy):shape.moveTo(xx,yy)}shape.closePath();const g=new THREE.Group();group.add(g);mesh(new THREE.ExtrudeGeometry(shape,{depth:.13,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.025,bevelThickness:.025}),mat,g);g.position.set(x,y,.08);const disc=mesh(new THREE.CylinderGeometry(radius*.55,radius*.55,.16,40),mat,g);disc.rotation.x=Math.PI/2;disc.position.z=.08;gears.push(g)}gear(.7,16,blue,0,1.3);gear(.43,10,silver,-1.02,1.3);gear(.43,10,silver,1.02,1.3);gear(.43,10,silver,0,2.32);gear(.43,10,silver,0,.28);tube([[-.25,1.3,.32],[-.05,1.1,.32],[.3,1.55,.32]],.055,white);anim.push(t=>gears.forEach((g,i)=>g.rotation.z=(i===0?1:-1.6)*Math.min(t,5.5)*.48));
 }else{
  box(1.85,1.65,.85,graphite,0,.86,-.15);box(1.75,.12,1,silver,0,1.75,-.1);box(.8,1.15,.035,glass,-.35,.85,.3);box(.65,1.25,.045,blue,.52,.76,.3);box(.04,.24,.06,silver,.68,.79,.35);for(let i=0;i<8;i++){box(.23,.1,.6,i%2?white:blue,-.8+i*.23,1.62,.55).rotation.x=.3;const lip=cylinder(.115,.1,i%2?white:blue,-.8+i*.23,1.52,.83);lip.rotation.z=Math.PI/2;lip.rotation.x=Math.PI/2}const bag=new THREE.Group();group.add(bag);bag.position.set(-.85,.28,.95);box(.65,.72,.24,blue,0,.2,0,bag);const handle=ring(.19,.025,silver,bag);handle.position.y=.66;handle.scale.y=1.25;const parcels=[box(.48,.35,.43,silver,.72,.2,.85),box(.36,.28,.35,white,.72,.52,.85)];box(.065,.36,.44,blue,.72,.2,.85);anim.push(t=>{bag.position.y=.28+Math.sin(Math.min(t,4)/4*Math.PI)*.22;parcels.forEach((m,i)=>m.scale.setScalar(.05+.95*ease((t-i*.7)/1.2)))});
 }
 group.rotation.y=-.2;host.appendChild(renderer.domElement);let disposed=false,frame=0,last=0,time=0;
 const draw=()=>renderer.render(scene,camera);const resize=new ResizeObserver(()=>{const {width,height}=host.getBoundingClientRect();if(width&&height){renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();draw()}});resize.observe(host);
 function tick(now){frame=0;if(disposed||document.hidden)return;time=Math.min(7,time+(last?Math.min((now-last)/1000,.05):0));last=now;anim.forEach(f=>f(time));draw();if(time<7)frame=requestAnimationFrame(tick)}
 function start(){last=0;if(!frame&&!disposed&&!document.hidden&&time<7)frame=requestAnimationFrame(tick)}
 const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else start()};document.addEventListener('visibilitychange',visibility);anim.forEach(f=>f(0));start();
 return {dispose(){disposed=true;cancelAnimationFrame(frame);resize.disconnect();document.removeEventListener('visibilitychange',visibility);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());env.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}};
}
