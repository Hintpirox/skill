// red-hoodie-boy.js — blocky hero, back-to-camera pointing at sky.
// Messy dark hair, red hoodie (hood block behind neck), dark pants.
// Hero sits foreground-left, back view, so viewer looks WITH him at the threat.
// Usage: const hero=makeRedHoodieBoy(THREE); scene.add(hero.group); hero.pointUp()
export function makeRedHoodieBoy(T,hoodie=0xe01f26){
  const g=new T.Group();
  const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),
    new T.MeshStandardMaterial({color:c,roughness:.85}));
    m.position.set(x,y,z);g.add(m);return m;};
  box(.95,1.15,.55,hoodie,0,1.4,0);                    // torso
  box(.7,.45,.3,hoodie,0,2.05,-.42);                   // hood lump on back
  box(.72,.72,.72,0xf2c49b,0,2.35,0);                  // head
  // messy hair: top slab + spikes, same every scene (identity lock)
  box(.8,.3,.8,0x2b1c12,0,2.78,0);
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2;
    const spike=box(.16,.42,.16,0x2b1c12,Math.cos(a)*.3,2.95,Math.sin(a)*.3);
    spike.rotation.z=Math.cos(a)*.5;spike.rotation.x=-Math.sin(a)*.5;}
  const armL=box(.3,1.05,.3,hoodie,-.65,1.4,0);
  const armR=box(.3,1.05,.3,hoodie,.65,1.4,0);
  armL.geometry.translate(0,-.4,0);armR.geometry.translate(0,-.4,0); // shoulder pivot
  armL.position.y=1.85;armR.position.y=1.85;
  box(.36,.9,.36,0x1d2733,-.24,.45,0);box(.36,.9,.36,0x1d2733,.24,.45,0); // pants
  box(.38,.16,.58,0xffffff,-.24,.08,.08);box(.38,.16,.58,0xffffff,.24,.08,.08);
  const eyes=[box(.09,.15,.03,0x111111,-.16,2.4,.37),box(.09,.15,.03,0x111111,.16,2.4,.37)];
  const mouth=box(.24,.07,.03,0x7a2e2e,0,2.14,.37);
  return{group:g,armL,armR,eyes,mouth,
    pointUp(){armR.rotation.z=-2.6;armR.rotation.x=-.3;},   // point at sky
    armsDown(){armL.rotation.z=.08;armR.rotation.z=-.08;},
    holdHandsUp(){armL.rotation.z=2.7;armR.rotation.z=-2.7;}}; // ladder base
}
