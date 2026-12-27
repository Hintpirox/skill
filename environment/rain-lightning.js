// rain-lightning.js — rain particles + lightning flash + thunder hook
// Usage: const storm=makeStorm(THREE,scene); storm.update(dt); storm.flash()
export function makeStorm(T,scene){const N=1200,pos=new Float32Array(N*3);
 for(let i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*30;pos[i*3+1]=Math.random()*14;pos[i*3+2]=(Math.random()-.5)*30;}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
 const rain=new T.Points(geo,new T.PointsMaterial({color:0xaaccff,size:.07,transparent:true,opacity:.7}));
 scene.add(rain);const bolt=new T.PointLight(0xcfe4ff,0,60);bolt.position.set(0,12,-8);scene.add(bolt);
 return{update(dt){const p=geo.attributes.position.array;for(let i=0;i<N;i++){p[i*3+1]-=dt*11;if(p[i*3+1]<0)p[i*3+1]=14;}geo.attributes.position.needsUpdate=true;},
  flash(){bolt.intensity=8;setTimeout(()=>bolt.intensity=0,90);setTimeout(()=>{bolt.intensity=5;setTimeout(()=>bolt.intensity=0,70);},180);}};}
