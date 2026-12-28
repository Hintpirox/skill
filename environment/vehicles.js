// vehicles.js — cars, buses, train passing. Background alive always.
import * as THREE from 'three';
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:0.55,metalness:0.15});
const box=(w,h,d,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.castShadow=true;return m;};
function wheels(g,xs,z,r=0.34){xs.forEach(x=>[-z,z].forEach(zz=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.22,14),mat(0x222222));w.rotation.x=Math.PI/2;w.position.set(x,r,zz);g.add(w);}));}
export function car(color=0xe84a4a,night=false){
  const g=new THREE.Group();const body=box(2.6,0.62,1.25,color);body.position.y=0.58;g.add(body);
  const cabin=box(1.35,0.58,1.12,0xbfe3f2);cabin.position.set(-0.1,1.12,0);g.add(cabin);wheels(g,[-0.9,0.9],0.63);
  [-0.42,0.42].forEach(z=>{const h=box(0.08,0.2,0.3,night?0xfff2a0:0xf5f0c8);h.material.emissive=new THREE.Color(night?0xffd94d:0x222200);h.position.set(1.32,0.62,z);g.add(h);});
  return g;
}
export function bus(night=false){
  const g=new THREE.Group();const body=box(6.2,2.2,1.7,0xf2b134);body.position.y=1.55;g.add(body);
  for(let x=-2.5;x<=2.5;x+=1.05){const w=box(0.82,0.72,0.05,night?0xfff2b0:0xbfe3f2);w.position.set(x,1.95,0.87);g.add(w);}
  const sign=box(1.6,0.4,0.06,0x222222);sign.position.set(2.2,2.45,0.87);g.add(sign);wheels(g,[-2.1,2.1],0.85,0.48);return g;
}
export function train(night=false){
  const g=new THREE.Group();
  for(let i=0;i<4;i++){const c=box(5.4,2.3,1.9,i?0x4a7fb5:0xd94f4f);c.position.set(i*5.8,1.65,0);g.add(c);
    for(let x=-2;x<=2;x+=1){const w=box(0.72,0.72,0.05,night?0xfff2b0:0xcfeaf7);w.position.set(i*5.8+x,1.95,0.97);g.add(w);}}
  return g;
}
export function traffic(scene,{night=false}={}){
  const items=[];
  const add=(obj,z,speed,dir=1)=>{obj.position.set(-45+items.length*17,0,z);if(dir<0)obj.rotation.y=Math.PI;scene.add(obj);items.push({obj,speed:speed*dir});};
  add(car(0xe84a4a,night),-1.8,7);add(car(0x4a7fe8,night),1.8,6,-1);add(bus(night),-1.9,4.5);
  add(car(0x53b06a,night),1.8,8,-1);add(car(0xf2f2f2,night),-1.8,6.5);
  const tr=train(night);tr.position.set(-70,0,-18);scene.add(tr);
  // rails
  [-18.7,-17.3].forEach(z=>{const r=new THREE.Mesh(new THREE.BoxGeometry(120,0.08,0.14),mat(0x888888));r.position.set(0,0.12,z);scene.add(r);});
  return {update(dt){items.forEach(({obj,speed})=>{obj.position.x+=speed*dt;if(obj.position.x>52)obj.position.x=-52;if(obj.position.x<-52)obj.position.x=52;});
    tr.position.x+=11*dt;if(tr.position.x>85)tr.position.x=-95;}};
}
