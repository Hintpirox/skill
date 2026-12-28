// world.js — full surrounding environment, famous In-this-town style
// Rule: no empty background. Layers: foreground / midground / background.
// Far: mountains + skyline. Mid: buildings, streets, vehicles. Near: walkway, grass, trees, people.
import * as THREE from 'three';
const mat=(c,r=0.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
const box=(w,h,d,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.castShadow=m.receiveShadow=true;return m;};
export function mountains(scene){
  const g=new THREE.Group();
  [[-38,7,-70,26,15],[0,9,-78,34,19],[38,7,-70,26,15],[-18,6,-62,20,12],[20,6,-64,22,13]].forEach(([x,y,z,w,h])=>{
    const m=new THREE.Mesh(new THREE.ConeGeometry(w/2,h,5),mat(0x6b7f9e,1));m.position.set(x,y,z);g.add(m);
    const snow=new THREE.Mesh(new THREE.ConeGeometry(w/7,h/4,5),mat(0xffffff,0.7));snow.position.set(x,y+h/2-h/8,z);g.add(snow);
  }); scene.add(g); return g;
}
export function skyline(scene){
  const g=new THREE.Group(); const cols=[0xd9a066,0xb8c4d6,0xe3cfa8,0xc98a7a,0x9fb4c7];
  for(let i=0;i<18;i++){const h=6+((i*37)%14),b=box(4.5,h,4,cols[i%5]);b.position.set(-42+i*5,h/2,-46-(i%3)*5);g.add(b);
    for(let y=1.5;y<h-1;y+=1.8)for(let x=-1.2;x<=1.2;x+=1.2){const w=box(0.7,0.9,0.06,0xfff2b0);w.material.emissive=new THREE.Color(0x665511);w.position.set(b.position.x+x,y,b.position.z+2.03);g.add(w);}}
  scene.add(g); return g;
}
export function street(scene,{length=90}={}){
  const g=new THREE.Group();
  const road=box(length,0.08,7,0x3a3f47);road.position.set(0,0.04,0);g.add(road);
  for(let x=-length/2+2;x<length/2;x+=4){const s=box(2,0.02,0.22,0xffffff);s.position.set(x,0.1,0);g.add(s);} // centre markings
  [-4.6,4.6].forEach(z=>{const walk=box(length,0.16,2.2,0xb9b3a8);walk.position.set(0,0.08,z);g.add(walk);
    for(let x=-length/2;x<length/2;x+=3){const seam=box(0.06,0.02,2.2,0x8f8a80);seam.position.set(x,0.17,z);g.add(seam);}});
  // zebra crossing
  for(let z=-3;z<=3;z+=1.1){const s=box(2.6,0.02,0.55,0xffffff);s.position.set(8,0.1,z);g.add(s);}
  scene.add(g); return g;
}
export function greenery(scene){
  const g=new THREE.Group();
  [-16,-8,0,16].forEach((x,i)=>{[-7.5,7.5].forEach(z=>{
    const grass=box(7,0.1,3,0x5da85a);grass.position.set(x,0.05,z);g.add(grass);
    const trunk=box(0.35,2.2,0.35,0x7a5230);trunk.position.set(x-2,1.1,z);g.add(trunk);
    [[0,3.4,0,1.5],[-0.8,2.9,0,1.1],[0.8,2.9,0,1.1]].forEach(([dx,y,dz,r])=>{
      const leaf=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),mat(i%2?0x3f8f46:0x57a84e));leaf.position.set(x-2+dx,y,z+dz);leaf.castShadow=true;g.add(leaf);});
    const bush=new THREE.Mesh(new THREE.SphereGeometry(0.65,9,7),mat(0x4c9a4f));bush.position.set(x+1.8,0.55,z);g.add(bush);
    [0xff6b81,0xffd166,0xffffff].forEach((c,j)=>{const f=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),mat(c));f.position.set(x+0.6+j*0.7,0.32,z+(j%2?0.7:-0.7));g.add(f);});
  });}); scene.add(g); return g;
}
export function streetLights(scene,night=false){
  const g=new THREE.Group();
  for(let x=-36;x<=36;x+=12){[-4.2,4.2].forEach(z=>{
    const pole=box(0.14,4.6,0.14,0x444a52);pole.position.set(x,2.3,z);g.add(pole);
    const arm=box(0.12,0.12,1.1,0x444a52);arm.position.set(x,4.6,z+(z<0?0.5:-0.5));g.add(arm);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(0.24,10,8),new THREE.MeshStandardMaterial({color:0xfff3b0,emissive:night?0xffc94d:0x554411,emissiveIntensity:night?2.2:0.4}));
    bulb.position.set(x,4.5,z+(z<0?1:-1));g.add(bulb);
    if(night){const p=new THREE.PointLight(0xffd98a,18,13,1.8);p.position.copy(bulb.position);g.add(p);}
  });} scene.add(g); return g;
}
export function buildWorld(scene,{night=false}={}){
  mountains(scene); skyline(scene); street(scene); greenery(scene); streetLights(scene,night);
}
