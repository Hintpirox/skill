// scrap-shop.js — full scrap shop: piles TVs/fans/bicycles/wires, radio in pile
export function makeScrapShop(T){const g=new T.Group();
 const box=(w,h,d,c,x,y,z,ry=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m;};
 box(8,.1,8,0x8a7a5f,0,0,0);box(8,3.4,.2,0x9c8465,0,1.7,-4); // floor+back wall
 box(3,.9,1,0x6b4226,0,.45,1.5); // counter
 for(let i=0;i<14;i++){const x=-3+Math.random()*6,z=-3+Math.random()*4;
  box(.8,.6,.5,[0x333333,0x777777,0x995522,0x445566][i%4],x,.3+Math.random()*.8,z,Math.random());} // junk piles
 for(let i=0;i<4;i++)box(.9,.7,.15,0x222222,-3+i*2,1.8,-3.8); // old TVs on wall
 const radio=box(.7,.45,.3,0x8b5a2b,.6,1.15,1.5); // old radio on counter
 box(.05,.9,.05,0xcccccc,.85,1.8,1.5); // bent antenna
 return{group:g,radio};}
