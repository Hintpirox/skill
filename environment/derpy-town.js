// derpy-town.js — bright saturated school street, phone-trap style.
// Wet road reflection feel, red school, houses, trees, lamp, mailbox, clouds.
// Scene is NEVER empty: foreground hero space left, town fills the rest.
// Usage: const town=makeDerpyTown(THREE); scene.add(town.group); town.update(t)
export function makeDerpyTown(T){
  const g=new T.Group();
  const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.8});
  const box=(w,h,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),mat(c));
    m.position.set(x,y,z);g.add(m);return m;};
  // sky handled by renderer clear colour / fog: use saturated blue 0x2f9df4
  const road=box(9,.1,60,0x4a4f57,0,0,-10);
  road.material=new T.MeshStandardMaterial({color:0x4a4f57,roughness:.25,metalness:.35}); // wet
  for(let i=0;i<9;i++)box(.28,.12,1.6,0xffd83d,0,.06,4-i*4);       // centre dashes
  box(2.6,.14,60,0xd9d9d9,-5.8,.02,-10);box(2.6,.14,60,0xd9d9d9,5.8,.02,-10); // sidewalks
  box(30,.1,60,0x58b368,0,-.06,-10);                               // grass base
  // red school at end of street, clock + sign letters as white blocks
  box(11,6,6,0xb84a32,0,3,-26);box(11.4,.7,6.4,0xffffff,0,6.2,-26);
  box(3.4,2.2,.3,0x2456c8,0,1.6,-22.8);                            // blue doors
  const clock=new T.Mesh(new T.CircleGeometry(.85,32),
    new T.MeshBasicMaterial({color:0xffffff}));
  clock.position.set(0,5.2,-22.9);g.add(clock);
  for(const x of[-3.6,-1.8,1.8,3.6])for(const y of[2,4.2])
    box(1.25,1.5,.15,0xbfe6ff,x,y,-22.9);                          // windows
  // houses both sides, pastel, pitched roofs
  const houseCols=[0xf6e3c5,0xf9c6c0,0xc5e3f6,0xd9f2c5,0xf6efc5];
  for(let i=0;i<6;i++){const side=i%2?1:-1,z=-4-Math.floor(i/2)*9;
    box(4.6,3.6,4.6,houseCols[i%5],side*9.5,1.8,z);
    const roof=new T.Mesh(new T.ConeGeometry(3.9,2,4),mat(0x51606e));
    roof.position.set(side*9.5,4.6,z);roof.rotation.y=Math.PI/4;g.add(roof);
    box(1,1.2,.15,0xfff2b0,side*7.15,2.1,z);                       // lit window
    // round tree + lamp + mailbox props
    box(.3,1.8,.3,0x6b4226,side*6.4,.9,z+2.6);
    const leaf=new T.Mesh(new T.SphereGeometry(1.35,14,12),mat(0x2e8b3a));
    leaf.position.set(side*6.4,2.9,z+2.6);g.add(leaf);
    box(.14,3.6,.14,0x22303c,side*5.1,1.8,z-2.4);
    box(1.1,.14,.14,0x22303c,side*4.7,3.6,z-2.4);
    box(.75,.5,.5,0xe63946,side*6.9,1.05,z-3.4);                   // mailbox
    box(.12,1,.12,0x8a5a33,side*6.9,.5,z-3.4);}
  // puffy low clouds
  const clouds=[];
  for(let i=0;i<7;i++){const cl=new T.Group();
    for(let j=0;j<4;j++){const s=new T.Mesh(new T.SphereGeometry(1+Math.random(),12,10),
      new T.MeshStandardMaterial({color:0xffffff,roughness:1}));
      s.position.set(j*1.3-2,Math.random()*.5,0);s.scale.y=.55;cl.add(s);}
    cl.position.set(-16+Math.random()*32,11+Math.random()*5,-18-Math.random()*22);
    g.add(cl);clouds.push(cl);}
  return{group:g,update(t){clouds.forEach((c,i)=>{
    c.position.x+=Math.sin(t*.05+i)*.002;});}};
}
// Lighting for this look: hemisphere (sky blue/grass) + strong sun, shadows on.
// renderer.toneMapping = ACESFilmic, exposure 1.15; saturation via material colours.
