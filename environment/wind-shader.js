// Wind shader — USE WHEN: trees, grass, flags, bunting, hoodie strings, hair,
// curtains, balloon string. Scene must breathe; nothing frozen.
export const windVertexChunk=`
uniform float uTime;uniform float uWindStrength;uniform vec2 uWindDir;
// Call before gl_Position, after computing local pos; bend grows with height (uv.y or pos.y).
vec3 applyWind(vec3 pos,float height01,vec2 worldXZ){
 float gust=.6+.4*sin(uTime*.7+worldXZ.x*.05+worldXZ.y*.03);
 float sway=sin(uTime*1.8+worldXZ.x*.35+worldXZ.y*.25)*.08
           +sin(uTime*3.7+worldXZ.x*1.2)*.025;
 float bend=sway*gust*uWindStrength*height01*height01;
 pos.x+=uWindDir.x*bend;pos.z+=uWindDir.y*bend;pos.y-=abs(bend)*.25;return pos;}`;
// THREE: material.onBeforeCompile inject chunk, replace begin_vertex:
//   vec3 transformed = applyWind(position, uv.y, (modelMatrix*vec4(position,1.)).xz);
// Grass/trees strong, flags stronger + flutter, clothes/hair subtle. Storm: raise strength.
export function windOffset(time,x,z,height01,strength=1){const gust=.6+.4*Math.sin(time*.7+x*.05+z*.03);
 return Math.sin(time*1.8+x*.35+z*.25)*.08*gust*strength*height01*height01;}
