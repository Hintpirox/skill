// Water shader — USE WHEN: river, lake, pond, fountain, wet street reflection,
// oil/gold liquid (recolour). Moving ripples + sun glint, never flat blue plane.
export const waterVertex=`varying vec3 vWorld;varying vec2 vUv;uniform float uTime;
void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);
 w.y+=sin(w.x*.8+uTime*1.6)*.03+cos(w.z*.7+uTime*1.3)*.03;vWorld=w.xyz;
 gl_Position=projectionMatrix*viewMatrix*w;}`;
export const waterFragment=`uniform float uTime;uniform vec3 uDeep,uShallow,uSunDir,uCam;
varying vec3 vWorld;varying vec2 vUv;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=vWorld.xz*.6;
 float n=noise(p+uTime*.25)*.6+noise(p*2.3-uTime*.35)*.4;
 vec3 N=normalize(vec3((n-.5)*.55,1.,(noise(p+9.+uTime*.2)-.5)*.55));
 vec3 V=normalize(uCam-vWorld);float fres=pow(1.-max(dot(N,V),0.),3.);
 vec3 c=mix(uDeep,uShallow,n);c=mix(c,vec3(.75,.88,1.),fres*.65);
 float spec=pow(max(dot(reflect(-normalize(uSunDir),N),V),0.),90.);
 c+=spec*vec3(1.,.95,.8)*1.2;gl_FragColor=vec4(c,.88);}`;
// THREE.ShaderMaterial transparent:true, uniforms uTime updated each frame.
// Night: darken deep colour, moon glint. Oil: uDeep near-black, rainbow fresnel tint.
export const waterUniforms=()=>({uTime:{value:0},uDeep:{value:[.02,.18,.28]},
 uShallow:{value:[.1,.55,.65]},uSunDir:{value:[.5,.8,.3]},uCam:{value:[0,5,10]}});
