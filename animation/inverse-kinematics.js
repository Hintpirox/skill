// Inverse kinematics (2-bone) — USE WHEN: feet plant on ground/stairs/rocks,
// hands grab balloon/radio/shovel/handle, arms reach, knees bend naturally.
// Prevents robot-straight limbs and floating feet.
export function solveTwoBone(root,target,lenA,lenB,poleDir={x:0,y:0,z:1}){
 const dx=target.x-root.x,dy=target.y-root.y,dz=target.z-root.z;
 let d=Math.hypot(dx,dy,dz);const max=lenA+lenB-.001,min=Math.abs(lenA-lenB)+.001;
 d=Math.min(max,Math.max(min,d));const ux=dx/(Math.hypot(dx,dy,dz)||1),uy=dy/(Math.hypot(dx,dy,dz)||1),uz=dz/(Math.hypot(dx,dy,dz)||1);
 const a=(lenA*lenA-lenB*lenB+d*d)/(2*d),h=Math.sqrt(Math.max(0,lenA*lenA-a*a));
 // pole component perpendicular to limb direction
 let px=poleDir.x-ux*(poleDir.x*ux+poleDir.y*uy+poleDir.z*uz),
     py=poleDir.y-uy*(poleDir.x*ux+poleDir.y*uy+poleDir.z*uz),
     pz=poleDir.z-uz*(poleDir.x*ux+poleDir.y*uy+poleDir.z*uz);
 const pl=Math.hypot(px,py,pz)||1;px/=pl;py/=pl;pz/=pl;
 return{joint:{x:root.x+ux*a+px*h,y:root.y+uy*a+py*h,z:root.z+uz*a+pz*h},
        end:{x:root.x+ux*d,y:root.y+uy*d,z:root.z+uz*d}};}
// Usage: leg root=hip target=footGround pole=forward; arm root=shoulder target=prop grip pole=down/back.
// Blend IK weight 0..1 with walk cycle so feet stick during stance, swing during step.
export function blendPos(a,b,w){return{x:a.x+(b.x-a.x)*w,y:a.y+(b.y-a.y)*w,z:a.z+(b.z-a.z)*w};}
