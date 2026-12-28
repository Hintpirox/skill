// Splat mapping — USE WHEN: ground blends grass/dirt/road edge/sand/snow/gold dust.
// No hard colour borders between grass, path, market cobblestone, mountain rock.
// Fragment shader: weights from height/slope/noise, normalized, textures tiled at diff scales.
export const splatFragment=`
uniform sampler2D tGrass,tDirt,tRock,tSand; uniform vec3 uCam;
varying vec2 vUv; varying vec3 vWorld; varying vec3 vNormal;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){float slope=1.0-clamp(vNormal.y,0.,1.);float n=noise(vWorld.xz*.08);
 float wRock=smoothstep(.25,.55,slope+n*.15);
 float wSand=smoothstep(1.2,.2,vWorld.y)*.8;
 float wDirt=smoothstep(.45,.75,noise(vWorld.xz*.05+7.))*.7;
 float wGrass=max(0.,1.-wRock-wSand-wDirt);
 float sum=wGrass+wDirt+wRock+wSand+.0001;
 vec3 c=(texture2D(tGrass,vWorld.xz*.35).rgb*wGrass+texture2D(tDirt,vWorld.xz*.3).rgb*wDirt
 +texture2D(tRock,vWorld.xz*.22).rgb*wRock+texture2D(tSand,vWorld.xz*.4).rgb*wSand)/sum;
 gl_FragColor=vec4(c,1.);}`;
// Vertex must pass vWorld/vNormal. Near roads force dirt/cobble weight via road mask texture if available.
export function splatWeights(height,slope,noiseV){const rock=Math.min(1,Math.max(0,(slope-.25)/.3));
 const sand=height<1.2?.8*(1-height/1.2):0,dirt=noiseV>.45?.7:0;
 const grass=Math.max(0,1-rock-sand-dirt),s=grass+dirt+rock+sand||1;
 return{grass:grass/s,dirt:dirt/s,rock:rock/s,sand:sand/s};}
