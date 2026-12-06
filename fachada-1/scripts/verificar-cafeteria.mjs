import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildCampusExterior} from '../src/exterior-campus.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
for(const [width,depth] of [[56,38],[48,32],[64,44]]){
 const sx=width/56,sz=depth/38,site=buildCampusExterior(new THREE.Group(),{width,depth});
 const cafe=site.root.getObjectByName('Cafetería y caseta técnica');assert(cafe);
 assert.equal(cafe.userData.photoReference,'CAFETERIA-R13');
 const find=n=>cafe.getObjectByName(n);
 for(const n of ['Letrero CAFETERÍA · isotipo · SENATI','Marquesina azul frontal','Mampara cafetería 1','Muro alto del corredor izquierdo','Murete frontal de terraza · piedra','Sombrilla blanca octogonal','Mostrador de atención'])assert(find(n),n);
 assert.equal(cafe.children.filter(o=>o.name==='Sombrilla blanca octogonal').length,2);
 assert(find('Mampara cafetería 1').material.transparent);
 const point=(x,z)=>({x:(-52+x)*sx,z:(3+z)*sz});
 const walk=(a,b)=>assert(site.canWalk(point(...a),point(...b),.18),'Paso debe quedar libre '+a+' a '+b);
 walk([3.2,4.3],[1.6,4.3]);walk([1.6,4.3],[-1.6,4.3]);walk([3.2,2.16],[1.8,2.16]);walk([1.8,2.16],[.1,2.16]);
 assert(!site.canWalk(point(3.3,-3.7),point(2.42,-3.7),.18),'Vidrio sólido debe impedir atravesar');
 assert(!site.canWalk(point(5.9,-8),point(5.35,-8),.18),'Murete debe impedir atravesar');
 assert.equal(site.heightAt(-39*sx,-8*sz),0);
 assert.equal(site.heightAt(-39*sx,8*sz),0);
 assert.equal(site.root.children.filter(o=>o.name==='Zona de seguridad circular').length,2);
 cafe.traverse(o=>{if(o.isMesh){assert(o.geometry.attributes.position.array.every(Number.isFinite));assert(o.position.toArray().every(Number.isFinite));}});
}
console.log('R13: cafetería, terraza, vidrio, corredor, entrada y zonas de seguridad verificados en tres escalas.');
