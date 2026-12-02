import assert from 'node:assert/strict';
import {advanceJump,sweepAxes,damp} from '../src/movement-core.js';
for(const dt of [1/30,1/60,1/120]){
 let h=0,v=4.4,peak=0,landed=false;
 for(let i=0;i<300;i++){const r=advanceJump(h,v,dt);h=r.height;v=r.velocity;peak=Math.max(peak,h);if(r.landed){landed=true;break;}}
 assert(landed);assert(h===0&&v===0);assert(Math.abs(peak-4.4**2/25)<.02);
}
let h=0,v=4.4;for(let i=0;i<20;i++){const r=advanceJump(h,v,.016,.23);h=r.height;v=r.velocity;assert(h<=.23);}
let x=0,z=0;const hit=sweepAxes(2,1,s=>{if(x+s>=.41)return false;x+=s;return true;},s=>{z+=s;return true;});assert(x<.41&&x>.30);assert(Math.abs(z-1)<1e-8);assert(hit.blockedX&&!hit.blockedZ);
assert(damp(0,1,12,.1)>0&&damp(0,1,12,.1)<1);
console.log('Fase 1: salto, gravedad, techo, subpasos, deslizamiento y suavizado OK.');
