// emotion.js — face expressions: happy/sad/scared/surprised/angry
// Usage: setEmotion(leo,'scared') // swaps eye/mouth scale+pos, head tilt
export function setEmotion(c,e){const m=c.mouth,ey=c.eyes;
 const map={happy:[1.4,.6,0],sad:[.7,.4,-.2],scared:[.6,1.6,.3],surprised:[.5,1.8,.4],angry:[1.2,.3,-.3],normal:[1,1,0]};
 const [mw,mh,tilt]=map[e]||map.normal; if(m){m.scale.set(mw,mh,1);}
 if(ey)ey.forEach(x=>x.scale.y=e==='scared'||e==='surprised'?1.6:e==='happy'?.5:1);
 if(c.head)c.head.rotation.z=tilt*0.2;}
