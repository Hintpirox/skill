// crowd-life.js — people living in the town, not frozen extras.
// Walkways, benches, kids playing, shopkeepers, road crossing.
import * as THREE from 'three';
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:0.85});
function person(shirt,pants,skin=0xf2c49b){
  const g=new THREE.Group();
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.55,0.75,0.32),mat(shirt));torso.position.y=1.05;g.add(torso);
  const head=new THREE.Mesh(new THREE.BoxGeometry(0.46,0.46,0.42),mat(skin));head.position.y=1.72;g.add(head);
  const hair=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.16,0.46),mat(0x2b2118));hair.position.y=1.98;g.add(hair);
  const limbs={};
  [['armL',-0.38,1.28],['armR',0.38,1.28]].forEach(([n,x,y])=>{const a=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.68,0.2),mat(shirt));a.geometry.translate(0,-0.3,0);a.position.set(x,y,0);g.add(a);limbs[n]=a;});
  [['legL',-0.16],['legR',0.16]].forEach(([n,x])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.72,0.24),mat(pants));l.geometry.translate(0,-0.34,0);l.position.set(x,0.72,0);g.add(l);limbs[n]=l;});
  g.userData.limbs=limbs;g.traverse(o=>{o.castShadow=true;});return g;
}
const palette=[[0xe84a4a,0x3355aa],[0x4a9fe8,0x333333],[0x53b06a,0x6b4a2f],[0xf2b134,0x3355aa],[0xb565d8,0x222244],[0xffffff,0xe84a4a]];
export function crowdLife(scene){
  const walkers=[],sitters=[],kids=[];
  for(let i=0;i<14;i++){const p=person(...palette[i%6]);const z=i%2?4.6:-4.6,dir=i%3?-1:1;
    p.position.set(-34+i*5.2,0.16,z);p.rotation.y=dir>0?Math.PI/2:-Math.PI/2;scene.add(p);
    walkers.push({p,dir,speed:1.1+(i%4)*0.22,phase:i*1.7});}
  // crossing the road at zebra (x=8)
  for(let i=0;i<3;i++){const p=person(...palette[(i+2)%6]);p.position.set(7.4+i*0.7,0,-4.5-i*2);scene.add(p);
    walkers.push({p,dir:1,speed:0.85,phase:i*2.3,cross:true});}
  // benches + sitters
  [-12,4,20].forEach(x=>{const bench=new THREE.Group();
    const seat=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.12,0.55),mat(0x8a5a33));seat.position.y=0.55;bench.add(seat);
    const back=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.6,0.1),mat(0x8a5a33));back.position.set(0,0.95,-0.28);bench.add(back);
    bench.position.set(x,0.16,6.4);scene.add(bench);
    const p=person(...palette[x%6<0?1:3]);p.position.set(x-0.4,0.18,6.45);p.userData.limbs.legL.rotation.x=p.userData.limbs.legR.rotation.x=-1.45;scene.add(p);sitters.push(p);});
  // kids playing with ball on grass
  for(let i=0;i<4;i++){const p=person(...palette[i%6]);p.scale.setScalar(0.72);p.position.set(-14+i*1.8,0.1,-7.5+(i%2)*1.4);scene.add(p);kids.push({p,phase:i*1.9});}
  const ball=new THREE.Mesh(new THREE.SphereGeometry(0.3,12,10),mat(0xff5544));ball.position.set(-11,0.4,-7);scene.add(ball);
  // shopkeeper waving outside shop
  const keeper=person(0x2e8b6e,0x444444);keeper.position.set(-6,0.16,-6.2);scene.add(keeper);
  let t=0;
  return {update(dt){t+=dt;
    walkers.forEach(({p,dir,speed,phase,cross})=>{const L=p.userData.limbs,s=Math.sin(t*6*speed+phase);
      L.legL.rotation.x=s*0.65;L.legR.rotation.x=-s*0.65;L.armL.rotation.x=-s*0.55;L.armR.rotation.x=s*0.55;
      if(cross){p.position.z+=speed*dt;p.rotation.y=0;if(p.position.z>5)p.position.z=-6;}
      else{p.position.x+=dir*speed*dt;if(p.position.x>40)p.position.x=-40;if(p.position.x<-40)p.position.x=40;}});
    sitters.forEach((p,i)=>{p.position.y=0.18+Math.sin(t*1.6+i)*0.015;p.userData.limbs.armR.rotation.x=-0.5+Math.sin(t*2+i)*0.18;});
    kids.forEach(({p,phase})=>{p.position.y=0.1+Math.abs(Math.sin(t*4+phase))*0.22;p.rotation.y=Math.sin(t*1.4+phase);});
    ball.position.y=0.35+Math.abs(Math.sin(t*3.2))*0.85;ball.position.x=-11+Math.sin(t*0.9)*1.6;
    keeper.userData.limbs.armR.rotation.z=-2.4+Math.sin(t*5)*0.45;
  }};
}
