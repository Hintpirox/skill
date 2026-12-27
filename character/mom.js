// mom.js — mom at home, cooking pose, warm clothes
import{makeLeo}from'./leo.js';
export function makeMom(T){const m=makeLeo(T);m.body.material.color.set(0x7a3b69);
 const bun=new T.Mesh(new T.SphereGeometry(.22,12,12),new T.MeshStandardMaterial({color:0x222222}));
 bun.position.set(0,2.75,-.15);m.group.add(bun);m.armR.rotation.x=-.8;return m;} // arm to pan
