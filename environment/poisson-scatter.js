// Poisson-disc scatter — USE WHEN: trees, grass tufts, flowers, rocks, crowd,
// market crates, gold nuggets. Natural spacing, never clumped rows or overlaps.
export function poissonScatter({width=100,depth=100,radius=2.5,tries=30,seed=7,accept=()=>true}={}){
 let s=seed>>>0;const rnd=()=>((s=(s*1664525+1013904223)>>>0)/2**32);
 const cell=radius/Math.SQRT2,gw=Math.ceil(width/cell),gh=Math.ceil(depth/cell);
 const grid=new Array(gw*gh).fill(-1),pts=[],active=[];
 const add=(x,z)=>{const p={x,z};grid[Math.floor(z/cell)*gw+Math.floor(x/cell)]=pts.length;pts.push(p);active.push(p);};
 add(rnd()*width,rnd()*depth);
 while(active.length){const i=(rnd()*active.length)|0,p=active[i];let placed=false;
  for(let t=0;t<tries;t++){const a=rnd()*Math.PI*2,d=radius*(1+rnd());
   const x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;
   if(x<0||z<0||x>=width||z>=depth||!accept(x,z))continue;
   const gx=Math.floor(x/cell),gz=Math.floor(z/cell);let ok=true;
   for(let zz=Math.max(0,gz-2);zz<=Math.min(gh-1,gz+2)&&ok;zz++)
    for(let xx=Math.max(0,gx-2);xx<=Math.min(gw-1,gx+2);xx++){const j=grid[zz*gw+xx];
     if(j>=0&&Math.hypot(pts[j].x-x,pts[j].z-z)<radius){ok=false;break;}}
   if(ok){add(x,z);placed=true;break;}}
  if(!placed)active.splice(i,1);}
 return pts.map(p=>({x:p.x-width/2,z:p.z-depth/2,rot:rnd()*Math.PI*2,scale:.8+rnd()*.5}));}
// accept(x,z): reject on roads/buildings/water via masks. Use InstancedMesh for trees/grass.
