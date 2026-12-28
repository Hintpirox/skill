// Atmosphere scattering — USE WHEN: every outdoor scene. Sky colour, sunset,
// distance haze on mountains/buildings, sun glow. Gives depth, kills flat look.
export const atmosphereFragment=`
uniform vec3 uSunDir;uniform float uHaze;varying vec3 vDir;
void main(){vec3 dir=normalize(vDir);float sunAmt=max(dot(dir,normalize(uSunDir)),0.);
 float day=clamp(uSunDir.y*2.2+.25,0.,1.);
 vec3 zenith=mix(vec3(.02,.04,.12),vec3(.18,.42,.85),day);
 vec3 horizon=mix(vec3(.12,.1,.22),vec3(.78,.86,.95),day);
 // sunset warmth when sun low
 float sunset=pow(1.-abs(uSunDir.y),3.)*pow(sunAmt,2.);
 horizon=mix(horizon,vec3(1.,.45,.18),sunset*.85);
 vec3 col=mix(horizon,zenith,pow(clamp(dir.y,0.,1.),.55));
 col+=vec3(1.,.85,.6)*pow(sunAmt,350.)*3.;      // sun disc
 col+=vec3(1.,.6,.3)*pow(sunAmt,8.)*.28*day;    // glow
 gl_FragColor=vec4(col,1.);}`;
// Fog for scene objects matching horizon: THREE.Fog(horizonColour, near, far)
// Mountains far = more haze/blue. Night: stars + moon separate, fog dark blue.
// Rayleigh approx: blue zenith, warm horizon at low sun — do not use plain solid sky.
export function fogForSun(sunY){const day=Math.min(1,Math.max(0,sunY*2.2+.25));
 return{color:day>.5?0xc7d9f2:0x1a2038,near:60,far:day>.5?420:260};}
