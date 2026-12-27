// leo.js — blocky Leo: fade haircut, red cap, red hoodie, jeans, shoes
// Usage: const leo=makeLeo(THREE); scene.add(leo.group)
export function makeLeo(T){const g=new T.Group();const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m;};
 const body=box(.9,1.1,.5,0xd92323,0,1.35,0); // red hoodie
 const head=box(.7,.7,.7,0xf2c49b,0,2.25,0);
 box(.74,.18,.74,0x1a1a1a,0,2.62,0); // fade hair top
 box(.8,.12,.8,0xd92323,0,2.78,0); box(.8,.08,.5,0xd92323,0,2.72,.55); // red cap + brim
 const armL=box(.28,1,.28,0xd92323,-.6,1.35,0),armR=box(.28,1,.28,0xd92323,.6,1.35,0);
 const legL=box(.34,.85,.34,0x2b4c9b,-.22,.45,0),legR=box(.34,.85,.34,0x2b4c9b,.22,.45,0);
 box(.36,.15,.55,0xffffff,-.22,.07,.08);box(.36,.15,.55,0xffffff,.22,.07,.08); // shoes
 const eyes=[box(.09,.14,.02,0x111111,-.15,2.3,.36),box(.09,.14,.02,0x111111,.15,2.3,.36)];
 const mouth=box(.22,.06,.02,0x7a2e2e,0,2.05,.36);
 return{group:g,body,head,armL,armR,legL,legR,eyes,mouth};}
