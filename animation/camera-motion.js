// Original camera motion helpers (Three.js-style, framework-agnostic math)
export function slowZoom(t, from=1, to=1.12){ return from + (to-from)*Math.min(1,Math.max(0,t)); }
export function easeInOut(t){ t=Math.min(1,Math.max(0,t)); return t*t*(3-2*t); }
export function panX(t, distance=0.6){ return (easeInOut(t)-0.5)*distance; }
export function followTarget(cam, target, lerp=0.06){
  cam.x += (target.x-cam.x)*lerp;
  cam.y += (target.y-cam.y)*lerp;
  return cam;
}
// Rule: apply at least one of zoom/pan/follow in every scene. No locked photo scenes.
