// camera.js — push-in, shake (lightning/scare), follow character
// Usage: pushIn(cam,target,dt); shake(cam,0.3); follow(cam,leo)
export function pushIn(cam,target,dt,speed=.4){cam.position.lerp(target,dt*speed);cam.lookAt(target);}
export function shake(cam,amt=.2){cam.position.x+=(Math.random()-.5)*amt;cam.position.y+=(Math.random()-.5)*amt;}
export function follow(cam,c,off={x:0,y:2,z:6}){cam.position.set(c.group.position.x+off.x,off.y,c.group.position.z+off.z);cam.lookAt(c.group.position);}
