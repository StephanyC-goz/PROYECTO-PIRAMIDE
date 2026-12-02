// Fase 1: físicas independientes del render y del modelo arquitectónico.
export const GRAVITY=12.5;
export function advanceJump(height,velocity,dt,limit=Infinity){
  const t=Math.max(0,Math.min(.05,dt)),cap=Math.max(0,limit);
  let next=height+velocity*t-GRAVITY*t*t/2, v=velocity-GRAVITY*t;
  if(next>=cap&&v>0){next=cap;v=0;}
  if(next<=0&&v<=0)return {height:0,velocity:0,landed:height>0||velocity>0};
  return {height:Math.max(0,Math.min(cap,next)),velocity:v,landed:false};
}
export function sweepAxes(dx,dz,stepX,stepZ,maxStep=.08){
  const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/maxStep));
  let blockedX=false,blockedZ=false;
  for(let i=0;i<n;i++){
    if(!blockedX&&dx!==0&&!stepX(dx/n))blockedX=true;
    if(!blockedZ&&dz!==0&&!stepZ(dz/n))blockedZ=true;
  }
  return {blockedX,blockedZ};
}
export function damp(current,target,rate,dt){return current+(target-current)*(1-Math.exp(-rate*Math.max(0,dt)));}
