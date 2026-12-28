// lighting-detail.js — street glow, window lights, sun shadows, sunset/night.
// Famous videos are never flat-lit: warm windows, long shadows, glowing lamps.
import * as THREE from 'three';
export const MODES={
  day:{sky:0x87c5eb,sun:0xfff3d6,sunPos:[28,42,18],sunI:2.6,amb:0.75,fog:[70,160]},
  sunset:{sky:0xf2a56b,sun:0xff9a4d,sunPos:[-34,10,14],sunI:2.1,amb:0.5,fog:[55,140]},
  night:{sky:0x14213d,sun:0x9db8e8,sunPos:[-18,30,-12],sunI:0.55,amb:0.28,fog:[45,120]},
};
export function applyLighting(scene,mode='day'){
  const m=MODES[mode];scene.background=new THREE.Color(m.sky);
  scene.fog=new THREE.Fog(m.sky,m.fog[0],m.fog[1]);
  const sun=new THREE.DirectionalLight(m.sun,m.sunI);sun.position.set(...m.sunPos);
  sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
  Object.assign(sun.shadow.camera,{left:-45,right:45,top:45,bottom:-45,near:1,far:130});
  sun.shadow.bias=-0.0004;scene.add(sun);
  scene.add(new THREE.HemisphereLight(m.sky,0x5a6b4a,m.amb));
  if(mode!=='day'){ // warm practical glow pools on street
    for(let x=-30;x<=30;x+=15){const p=new THREE.PointLight(0xffc978,mode==='night'?16:8,15,1.9);p.position.set(x,4.4,0);scene.add(p);}}
  return sun;
}
export function windowLights(building,{cols=3,rows=4,night=false}={}){
  // lit/unlit mix so buildings feel lived-in, not blank boxes
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const lit=night?((r*7+c*3)%4!==0):((r+c)%5===0);
    const w=new THREE.Mesh(new THREE.BoxGeometry(0.7,0.95,0.06),
      new THREE.MeshStandardMaterial({color:lit?0xffe9a8:0x9fc6dd,emissive:lit?0xffbe4d:0x000000,emissiveIntensity:lit?1.4:0}));
    w.position.set(-1.3+c*1.3,1.4+r*1.7,2.03);building.add(w);}
}
export function glowSprite(color=0xffd98a,scale=2.4){
  const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const g=x.createRadialGradient(64,64,2,64,64,64);g.addColorStop(0,'rgba(255,235,180,0.95)');g.addColorStop(1,'rgba(255,200,90,0)');
  x.fillStyle=g;x.fillRect(0,0,128,128);
  const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),color,transparent:true,depthWrite:false}));
  s.scale.setScalar(scale);return s; // put on street-light bulbs at night
}
