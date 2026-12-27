// town.js — full street: shops+signs, cars passing, trees, lamps. Never empty.
// Usage: const town=makeTown(THREE); scene.add(town.group); town.update(dt)
export function makeTown(T){const g=new T.Group();const cars=[];
 const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m;};
 box(14,.1,80,0x3a3a3a,0,0,0); // road
 for(let i=0;i<10;i++){const side=i%2?1:-1,z=-i*7;
  box(4,3+ (i%3),4,[0xc96f4a,0x4a7ac9,0xc9b44a,0x7ac94a][i%4],side*7,1.5,z); // shop
  box(4.2,.6,.2,0xffffff,side*7,3.4,z+2); // sign board
  const trunk=box(.25,1.4,.25,0x6b4226,side*4.5,.7,z-2);
  const leaf=new T.Mesh(new T.SphereGeometry(1,10,10),new T.MeshStandardMaterial({color:0x2e8b3a}));
  leaf.position.set(side*4.5,2.2,z-2);g.add(leaf);
  box(.12,3,.12,0x222222,side*3.6,1.5,z+1);} // lamp pole
 for(let i=0;i<6;i++){const car=new T.Group();
  const b=new T.Mesh(new T.BoxGeometry(1.6,.6,3.2),new T.MeshStandardMaterial({color:[0xdd3333,0x3366dd,0xeeeeee][i%3]}));
  b.position.y=.55;car.add(b);const top=new T.Mesh(new T.BoxGeometry(1.4,.55,1.7),new T.MeshStandardMaterial({color:0x223344}));
  top.position.y=1.1;car.add(top);car.position.set(i%2?1.8:-1.8,0,-i*13);car.userData.dir=i%2?1:-1;g.add(car);cars.push(car);}
 return{group:g,update(dt){cars.forEach(c=>{c.position.z+=c.userData.dir*dt*7;if(Math.abs(c.position.z)>45)c.position.z*=-1;});}};}
