// Volumetric clouds — USE WHEN: sky in wide/zoom-out shots, sunset, storm,
// flying scenes. Puffy lit clouds with depth, never flat white blobs/sprites only.
// Cheap raymarch in sky dome shader (steps low for render speed).
export const cloudFragment=`
uniform float uTime;uniform vec3 uSunDir;uniform vec3 uCamPos;varying vec3 vDir;
float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p*=2.1;a*=.5;}return s;}
float density(vec3 p){float d=fbm(p*.035+vec3(uTime*.008,0.,0.))-.52;
 d*=smoothstep(60.,95.,p.y)*smoothstep(190.,130.,p.y);return clamp(d*3.,0.,1.);}
void main(){vec3 dir=normalize(vDir);vec3 sky=mix(vec3(.65,.8,.95),vec3(.2,.45,.85),clamp(dir.y*1.6,0.,1.));
 vec3 col=sky;float trans=1.;
 if(dir.y>.02){vec3 p=uCamPos+dir*(70./max(dir.y,.05));
  for(int i=0;i<24;i++){float d=density(p);if(d>.01){float light=.55+.45*clamp(dot(normalize(vec3(0.,1.,0.)),uSunDir),0.,1.);
   vec3 cc=mix(vec3(.72,.76,.85),vec3(1.05),light);float a=d*.16*trans;col+=cc*a;trans*=1.-d*.16;if(trans<.05)break;}
   p+=dir*4.5;}}
 gl_FragColor=vec4(col,1.);}`;
// Sunset: tint cloud colour orange/pink, sky gradient warm. Storm: lower density threshold, grey.
// Quality fallback: fewer steps (12) for demo, 24-32 final.
