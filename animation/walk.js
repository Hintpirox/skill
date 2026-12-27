// walk.js — natural walk: legs/arms swing, body upright, feet on ground
// Usage: const w = makeWalk(leo); w.update(dt, speed); // speed 0 = idle
export function makeWalk(c){let t=0;return{update(dt,speed=1){t+=dt*6*speed;const s=Math.sin(t);
 if(c.legL)c.legL.rotation.x=s*0.7; if(c.legR)c.legR.rotation.x=-s*0.7;
 if(c.armL)c.armL.rotation.x=-s*0.5; if(c.armR)c.armR.rotation.x=s*0.5;
 if(c.body)c.body.position.y=Math.abs(Math.cos(t))*0.05; // bob
 c.group.position.z-=dt*1.6*speed;}}} // move forward straight, no sliding
