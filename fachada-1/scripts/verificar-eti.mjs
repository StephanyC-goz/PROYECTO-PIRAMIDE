import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildCampusExterior} from '../src/exterior-campus.js';
import {campusInteractions} from '../src/interaction-core.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
for(const [width,depth] of [[56,38],[48,32],[64,44]]){
 const sx=width/56,sz=depth/38,site=buildCampusExterior(new THREE.Group(),{width,depth}),root=site.root;
 const eti=root.getObjectByName('Escuela de Tecnologías de la Información');assert.equal(eti.userData.visualRevision,'ETI-R19');
 for(const n of ['Banner institucional ETI R19','Cubierta metálica inclinada ETI','Jardinera longitudinal ETI','Losa entre niveles ETI'])assert(eti.getObjectByName(n),n);
 assert.equal(eti.children.filter(o=>o.name.startsWith('Marco ventana superior ETI ')).length,7);
 assert.equal(root.children.filter(o=>o.name==='Contenedor gris de apoyo').length,1);
 for(const n of ['Contenedor inferior R19','Contenedor superior R19','Camión blanco de carga con rejillas','Vehículo azul detrás del portón','Carretilla de carga R19','NPC mantenimiento ETI R19','Pabellón colindante blanco y rojo'])assert(root.getObjectByName(n),n);
 const pos=(x,z)=>({x:x*sx,z:z*sz});
 for(let z=-12;z>=-26.6;z-=.075)assert(site.canWalk(pos(-39,z+.075),pos(-39,z),.18),'Ruta central bloqueada '+z);
 for(let x=-42.8;x>=-46.5;x-=.075)assert(site.canWalk(pos(x+.075,-24.75),pos(x,-24.75),.18),'Acceso ETI bloqueado '+x);
 assert(!site.canWalk(pos(-33,-18.1),pos(-34.1,-18.1),.18),'Camión sólido');
 assert(campusInteractions(root).some(a=>a.title==='Información Escuela de Tecnologías de la Información'));
 assert(campusInteractions(root).some(a=>a.title==='Portón de acceso industrial'));
 root.userData.tickCafeR16(1500);root.traverse(o=>{if(o.isMesh&&o.geometry?.attributes.position)assert(o.geometry.attributes.position.array.every(Number.isFinite),o.name);});
}
console.log('R19: ETI, contenedores, acceso peatonal, ruta central, camiones y paneles verificados en tres escalas.');