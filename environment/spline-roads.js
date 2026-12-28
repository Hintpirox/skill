// Spline roads — USE WHEN: curved streets, riverbank road, mountain path,
// camera dolly path, car/bus/train route. Roads bend, never only straight lines.
// Works with THREE.CatmullRomCurve3 if available, else built-in sampling.
export function catmullRom(points,samples=200){const pts=points.map(p=>({x:p[0],y:p[1]||0,z:p[2]||0}));
 const ext=[pts[0],...pts,pts[pts.length-1]],out=[];
 for(let s=0;s<pts.length-1;s++){const[p0,p1,p2,p3]=ext.slice(s,s+4);
  const n=Math.ceil(samples/(pts.length-1));
  for(let i=0;i<n;i++){const t=i/n,t2=t*t,t3=t2*t,outP={};
   for(const k of["x","y","z"])outP[k]=.5*((2*p1[k])+(-p0[k]+p2[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t2+(-p0[k]+3*p1[k]-3*p2[k]+p3[k])*t3);
   out.push(outP);}}out.push(pts[pts.length-1]);return out;}
export function roadRibbon(points,width=6,samples=200){const c=catmullRom(points,samples),verts=[],uvs=[],idx=[];
 c.forEach((p,i)=>{const q=c[Math.min(i+1,c.length-1)],r=c[Math.max(i-1,0)];
  let dx=q.x-r.x,dz=q.z-r.z;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
  verts.push(p.x-dz*width/2,p.y,p.z+dx*width/2,p.x+dz*width/2,p.y,p.z-dx*width/2);
  uvs.push(0,i*.25,1,i*.25);if(i<c.length-1){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}});
 return{positions:verts,uvs,indices:idx,centerline:c};}
// Add sidewalks = wider ribbon under road, centre dashes from centerline every N points,
// street lights/trash cans/benches offset perpendicular at intervals. Flatten terrain near road.
export function pointAt(centerline,t){const i=Math.min(centerline.length-1,Math.max(0,Math.floor(t*centerline.length)));return centerline[i];}
