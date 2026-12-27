// dealer.js — old scrap dealer: white beard, worn clothes
import{makeLeo}from'./leo.js';
export function makeDealer(T){const d=makeLeo(T);d.body.material.color.set(0x6b5a43);
 const beard=new T.Mesh(new T.BoxGeometry(.6,.7,.15),new T.MeshStandardMaterial({color:0xf5f5f5}));
 beard.position.set(0,1.95,.38);d.group.add(beard);return d;}
