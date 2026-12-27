// house.js — house outside (garden, warm windows) + inside (bed/table/posters/mom area)
export function makeHouse(T){const g=new T.Group();
 const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m;};
 box(6,3.2,5,0xe8d8b8,0,1.6,0); // walls
 const roof=new T.Mesh(new T.ConeGeometry(4.6,1.8,4),new T.MeshStandardMaterial({color:0xa33b2e}));
 roof.position.y=4.1;roof.rotation.y=Math.PI/4;g.add(roof);
 box(1,2,.15,0x6b4226,0,1,2.55); // door
 [-1.8,1.8].forEach(x=>box(1.1,1.1,.1,0xffd97a,x,1.9,2.55)); // warm windows
 box(8,.1,3,0x3a9b4a,0,.05,4); // garden
 for(let i=0;i<8;i++)box(.18,.35,.18,[0xff6688,0xffcc33,0xff8844][i%3],-3+i*.85,.2,4.6); // flowers
 return{group:g};}
export function makeRoom(T){const g=new T.Group();
 const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);g.add(m);return m;};
 box(7,.1,6,0xb08968,0,0,0);box(7,3.4,.2,0xf0e0cc,0,1.7,-3); // floor+wall
 box(2.2,.6,1.1,0x4466aa,-2,.3,-1.8);box(2.2,.18,1.1,0xffffff,-2,.68,-1.8); // bed
 box(1.6,.08,.9,0x8b5a2b,1.6,.85,-2);box(.08,.85,.08,0x6b4226,1,.42,-2);box(.08,.85,.08,0x6b4226,2.2,.42,-2); // table
 box(1.2,1.5,.05,0xdd4455,-.5,2,-2.85);box(1,1.2,.05,0x3388cc,1.2,2.1,-2.85); // posters
 box(.9,1.6,.4,0x7a5230,2.9,.8,-2.5); // wardrobe/books
 return{group:g};}
