// day-night.js — sun/moon light + sky colour by hour (0-24)
export function setTime(T,scene,sun,hour){const day=hour>6&&hour<18.5,dusk=hour>=17&&hour<19.5;
 scene.background=new T.Color(dusk?0xff9a56:day?0x87ceeb:0x0b1120);
 sun.intensity=day?1.4:dusk?.8:.25;sun.color.set(dusk?0xffb27a:0xffffff);
 sun.position.set(Math.cos((hour-6)/12*Math.PI)*20,Math.sin((hour-6)/12*Math.PI)*18+2,8);}
