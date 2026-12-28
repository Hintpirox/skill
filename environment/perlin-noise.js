// Perlin noise — USE WHEN: mountains, hills, terrain, clouds, water height,
// rock/dirt variation. Never flat repeating ground. Seed it so town is stable.
const P=new Uint8Array(512); let seeded=false;
export function seedNoise(seed=1337){let s=seed>>>0;const rnd=()=>((s=(s*1664525+1013904223)>>>0)/2**32);
 const p=[...Array(256).keys()];for(let i=255;i>0;i--){const j=(rnd()*(i+1))|0;[p[i],p[j]]=[p[j],p[i]];}
 for(let i=0;i<512;i++)P[i]=p[i&255];seeded=true;}
const fade=t=>t*t*t*(t*(t*6-15)+10), lerp=(a,b,t)=>a+t*(b-a);
function grad(h,x,y){switch(h&7){case 0:return x+y;case 1:return x-y;case 2:return -x+y;case 3:return -x-y;
 case 4:return x;case 5:return -x;case 6:return y;default:return -y;}}
export function perlin2(x,y){if(!seeded)seedNoise();const X=Math.floor(x)&255,Y=Math.floor(y)&255;
 x-=Math.floor(x);y-=Math.floor(y);const u=fade(x),v=fade(y);
 return lerp(lerp(grad(P[P[X]+Y],x,y),grad(P[P[X+1]+Y],x-1,y),u),
             lerp(grad(P[P[X]+Y+1],x,y-1),grad(P[P[X+1]+Y+1],x-1,y-1),u),v);}
export function fbm(x,y,oct=5){let a=.5,f=1,s=0,n=0;for(let i=0;i<oct;i++){s+=a*perlin2(x*f,y*f);n+=a;a*=.5;f*=2.03;}return s/n;}
export function terrainHeight(x,z,{scale=.012,amp=18,ridge=false}={}){let h=fbm(x*scale,z*scale);
 if(ridge)h=1-Math.abs(h);return h*amp;}
// Three.js: displace PlaneGeometry vertices y=terrainHeight(x,z), computeVertexNormals().
