// crowd.js — background people walking both ways, alive street
// Usage: const crowd=makeCrowd(THREE,14); crowd.update(dt)
import{makeLeo}from'./leo.js';
export function makeCrowd(T,n=12){const people=[];const cols=[0x3366cc,0x33aa66,0xcc9933,0x8844aa,0x555555];
 for(let i=0;i<n;i++){const p=makeLeo(T);p.body.material.color.set(cols[i%cols.length]);
  p.group.position.set((i%2?2.5:-2.5),0,-i*4);p.dir=i%2?1:-1;people.push(p);}
 return{people,update(dt){people.forEach((p,i)=>{p.group.position.z+=p.dir*dt*1.2;
  const s=Math.sin(performance.now()/180+i);p.legL.rotation.x=s*.6;p.legR.rotation.x=-s*.6;
  p.armL.rotation.x=-s*.4;p.armR.rotation.x=s*.4;if(Math.abs(p.group.position.z)>30)p.dir*=-1;});}};}
