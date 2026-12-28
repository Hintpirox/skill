// Chunk streaming — USE WHEN: big town/world, zoom-out reveal, flying over town,
// train/car travel. Load detail near camera, simple far, no slow render / pop-in.
export class ChunkStreamer{
 constructor({chunkSize=64,radius=2,build,dispose}){this.size=chunkSize;this.radius=radius;
  this.build=build;this.dispose=dispose;this.loaded=new Map();}
 key(cx,cz){return cx+","+cz;}
 update(camX,camZ){const ccx=Math.floor(camX/this.size),ccz=Math.floor(camZ/this.size);
  const want=new Set();
  for(let dz=-this.radius;dz<=this.radius;dz++)for(let dx=-this.radius;dx<=this.radius;dx++){
   const cx=ccx+dx,cz=ccz+dz,k=this.key(cx,cz);want.add(k);
   const dist=Math.max(Math.abs(dx),Math.abs(dz));
   const lod=dist===0?0:dist===1?1:2; // 0 full detail,1 medium,2 silhouette/low
   const cur=this.loaded.get(k);
   if(!cur){this.loaded.set(k,{lod,obj:this.build(cx,cz,lod)});}
   else if(cur.lod!==lod){this.dispose?.(cur.obj);this.loaded.set(k,{lod,obj:this.build(cx,cz,lod)});}}
  for(const[k,v]of[...this.loaded])if(!want.has(k)){this.dispose?.(v.obj);this.loaded.delete(k);}}
}
// build(cx,cz,lod): seeded per chunk (same town every render), reuse geometries/materials,
// InstancedMesh trees/lights/crowd. Preload ring before camera moves; fade/scale-in new chunks.
// Hero area (Leo street/market/school) always LOD0 pinned, never streamed out mid-scene.
export function chunkSeed(cx,cz){return ((cx*374761393)^(cz*668265263))>>>0;}
