// derpy-phone-effects.js — original Three.js effects in the phone-trap style:
// giant thumb in sky, scroll-erase wipe, sky-screen crack, stacking tower,
// human ladder, bird hitting invisible barrier.
// Usage: import {makeGiantThumb,makeSkyCrack,makeStackTower,makeHumanLadder,eraseTown,makeBarrierBird}
//        from './derpy-phone-effects.js'

function fingerprintTexture(T){
  const c=document.createElement('canvas');c.width=c.height=512;
  const x=c.getContext('2d');x.fillStyle='#e8b48f';x.fillRect(0,0,512,512);
  x.strokeStyle='rgba(150,90,55,.85)';x.lineWidth=5;
  for(let r=18;r<330;r+=17){x.beginPath();
    x.ellipse(256,270,r,r*0.78,0,0,Math.PI*2);x.stroke();}
  const t=new T.CanvasTexture(c);return t;
}

// Giant realistic thumb: capsule angled from top-right, fingerprint on pad,
// rainbow glass rings where it presses the sky. Scale: fill top 45% of frame.
export function makeGiantThumb(T){
  const g=new T.Group();
  const skin=new T.MeshStandardMaterial({color:0xe8b48f,roughness:.55});
  const finger=new T.Mesh(new T.CapsuleGeometry(2.2,7,8,24),skin);
  finger.rotation.z=0.7;finger.position.set(2.5,4.5,0);g.add(finger);
  const pad=new T.Mesh(new T.CircleGeometry(2.15,40),
    new T.MeshBasicMaterial({map:fingerprintTexture(T),transparent:true,opacity:.95}));
  pad.position.set(-0.4,1.2,1.6);pad.rotation.x=-0.35;g.add(pad);
  const ringCols=[0x66d9ff,0xfff27a,0xff9ad5,0x9dffb0];
  ringCols.forEach((col,i)=>{
    const ring=new T.Mesh(new T.TorusGeometry(2.5+i*0.45,0.09,8,64),
      new T.MeshBasicMaterial({color:col,transparent:true,opacity:.55-i*0.1}));
    ring.position.copy(pad.position);ring.rotation.x=Math.PI/2-0.35;
    ring.scale.y=0.78;g.add(ring);});
  return{group:g,update(t){ // slow press: down, hold, lift — viewer scroll feel
    const p=(Math.sin(t*0.7)+1)/2;g.position.y=-p*0.8;g.rotation.z=p*0.03;}};
}

// Scroll erase: wipe town top-to-bottom in bands, white flash per band.
// objects: array of meshes/groups sorted by height desc; progress 0..1
export function eraseTown(objects,progress){
  objects.forEach((o,i)=>{
    const at=i/Math.max(1,objects.length-1);
    const local=Math.min(1,Math.max(0,(progress-at)*6));
    o.visible=local<1;
    if(o.material&&o.material.emissive)o.material.emissive.setScalar(local*0.9);
    o.scale.y=Math.max(0.001,1-local);});
}

// Sky-screen crack: jagged white lines from a hit point. grow 0..1, hit twice.
export function makeSkyCrack(T,branches=14){
  const g=new T.Group();const lines=[];
  for(let i=0;i<branches;i++){
    const a=(i/branches)*Math.PI*2+Math.random()*0.4;
    const pts=[new T.Vector3(0,0,0)];let p=new T.Vector3();
    for(let s=0;s<5;s++){p=p.clone().add(new T.Vector3(
      Math.cos(a+ (Math.random()-.5)*.7)*(0.7+Math.random()),
      Math.sin(a+ (Math.random()-.5)*.7)*(0.7+Math.random()),0));pts.push(p);}
    const line=new T.Line(new T.BufferGeometry().setFromPoints(pts),
      new T.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.95}));
    line.userData.full=pts;g.add(line);lines.push(line);}
  return{group:g,setGrow(k){lines.forEach(l=>{
    const n=Math.max(2,Math.floor(l.userData.full.length*k));
    l.geometry.setFromPoints(l.userData.full.slice(0,n));l.visible=k>0;});}};
}

// Stacking tower: cars on houses on school, slight tilt each layer, wobble.
export function makeStackTower(T){
  const g=new T.Group();
  const box=(w,h,d,c,x,y,z,rz=0)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),
    new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);m.rotation.z=rz;g.add(m);return m;};
  box(7,3.4,5,0xb84a32,0,1.7,0);                 // school base
  box(5.4,2.6,4.4,0xf2d492,0.2,4.7,0,0.02);      // house
  box(5.8,0.5,4.8,0x7a3b2e,0.2,6.2,0,0.02);      // roof slab
  box(3.6,2.2,3.6,0xa8d8ea,-0.2,7.5,0,-0.03);    // smaller house
  const car=new T.Group();                        // car on top, tilted
  const body=new T.Mesh(new T.BoxGeometry(1.7,.6,3.4),
    new T.MeshStandardMaterial({color:0xdd3333}));body.position.y=.4;car.add(body);
  const top=new T.Mesh(new T.BoxGeometry(1.5,.55,1.8),
    new T.MeshStandardMaterial({color:0x223344}));top.position.y=.95;car.add(top);
  car.position.set(0.1,8.7,0);car.rotation.z=0.08;g.add(car);
  return{group:g,topY:9.6,update(t){g.rotation.z=Math.sin(t*1.6)*0.006;}}; // wobble
}

// Human ladder: people standing on shoulders, arms up holding next feet.
export function makeHumanLadder(T,makePerson,people=6){
  const g=new T.Group();const cols=[0x3a7bd5,0x43b581,0xf2b134,0x9b5de5,0xef476f,0x118ab2];
  for(let i=0;i<people;i++){
    const p=makePerson(T,cols[i%cols.length]);
    p.group.position.set((i%2?0.12:-0.12),i*1.85,0);
    if(p.armL)p.armL.rotation.z=2.7; if(p.armR)p.armR.rotation.z=-2.7; // arms up
    g.add(p.group);}
  return{group:g,topY:people*1.85,update(t){
    g.rotation.z=Math.sin(t*1.3)*0.01;}}; // sway, alive not frozen
}

// Bird flies up, smacks invisible barrier, crack flash, falls. Loop with t.
export function makeBarrierBird(T,barrierY=12){
  const g=new T.Group();
  const body=new T.Mesh(new T.SphereGeometry(.32,12,10),
    new T.MeshStandardMaterial({color:0xffffff}));body.scale.set(1,.8,1.5);g.add(body);
  const wingGeo=new T.BoxGeometry(.9,.06,.4);
  const wingMat=new T.MeshStandardMaterial({color:0xdfe9f5});
  const wl=new T.Mesh(wingGeo,wingMat);wl.position.x=-.5;g.add(wl);
  const wr=new T.Mesh(wingGeo,wingMat);wr.position.x=.5;g.add(wr);
  return{group:g,update(t){
    const k=(t%4)/4; // 0..1 loop: rise 0-.55, hit, fall .55-1
    if(k<0.55){g.position.y=2+(barrierY-2)*(k/0.55);g.rotation.x=-0.5;}
    else{const f=(k-0.55)/0.45;g.position.y=barrierY-f*f*(barrierY-2);
      g.rotation.x=f*4;} // tumble down
    const flap=Math.sin(t*18)*0.7;wl.rotation.z=flap;wr.rotation.z=-flap;}};
}
