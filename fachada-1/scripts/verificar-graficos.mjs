import assert from 'node:assert/strict';
import {QUALITY_PRESETS,normalizeQuality,renderScale,nextAdaptive,LIGHTING} from '../src/graphics-core.js';
assert.equal(normalizeQuality('wrong'),'alto');
assert.equal(normalizeQuality('wrong','wrong'),'alto');
for(const p of Object.values(QUALITY_PRESETS)){
 for(const [w,h,dpr] of [[1920,1080,1],[3840,2160,2],[1280,720,1.5],[800,600,1]]){
  const n=renderScale(p,dpr,w,h);assert(Number.isFinite(n)&&n>=.55&&n<=Math.max(.55,dpr));assert(n<=p.dpr);
  assert(renderScale(p,dpr,w,h,.65)<=n);
 }
}
assert(nextAdaptive(1,25)<1);assert(nextAdaptive(.65,20)===.65);assert(nextAdaptive(.8,60)>.8);assert(nextAdaptive(1,60)===1);
assert(LIGHTING.night.sun<LIGHTING.day.sun);
console.log('Fase 2: perfiles, límite de resolución, adaptación de FPS e iluminación OK.');

import {surfaceMaps,surfaceHeight} from '../src/surface-pbr.js';
for(const kind of ['concrete','tile','fabric']){const maps=surfaceMaps(kind);assert(maps===surfaceMaps(kind));assert.equal(maps.normal.image.width,256);assert.equal(maps.rough.image.data.length,256*256*4);assert(Number.isFinite(surfaceHeight(kind,.22,.37)));assert(maps.normal.image.data.some((v,i)=>i%4===0&&v!==128));}
console.log('Mapas PBR procedurales y caché OK.');

assert(nextAdaptive(1,50)<1);assert.equal(nextAdaptive(.8,56),.8);assert(nextAdaptive(.8,59)>.8);
