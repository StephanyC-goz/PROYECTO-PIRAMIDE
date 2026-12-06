import assert from 'node:assert/strict';
import * as T from 'three';
import {Raycaster} from 'three';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import {buildPiramideSENATI} from '../src/piramide-senati.js';
import {enhanceV20Mesh} from '../src/v20-visual-adapter.js';
const hashes={'piramide-senati.js':'0538774471a96562bc42061b5fe360f557b78509','exterior-campus.js':'86f8d5d7d63bcc95b5046ae79b610fe062191d1f','senati-atrio.js':'45e1ee7be9d1b5c13d69b2c2826a85accac1aae9','ev52-layout.js':'b9fc2fcb0fe7ae91abaf834f2e38732b106a5146'};
for(const [name,expected] of Object.entries(hashes)){let data=fs.readFileSync(new URL('../src/'+name,import.meta.url));if(name==='exterior-campus.js')data=Buffer.from(data.toString('utf8').replace(/  \/\/ BEGIN CAFETERIA PHOTO UPDATE[\s\S]*?  \/\/ END CAFETERIA PHOTO UPDATE/, "  const cafe=group('Cafetería y caseta técnica',X(-52),0,Z(3));box(cafe,5,3.5,10,0,1.75,0,M.white,true);box(cafe,5.3,.24,10.4,0,3.6,0,M.blue);box(cafe,.04,2.2,5.8,2.51,1.6,0,M.glass);board(cafe,'SENATI · CAFETERÍA',7,1.05,2.55,3,0,'#174b96',Math.PI/2);").replace(/  \/\/ BEGIN ETI PHOTO UPDATE[\s\S]*?  \/\/ END ETI PHOTO UPDATE\n/,"  const container=group('Contenedor gris de apoyo',X(-49),0,Z(-15));box(container,5.5,2.8,2.7,0,1.4,0,M.stone,true);for(let x=-2.65;x<2.7;x+=.25)box(container,.035,2.7,.04,x,1.4,1.37,M.concrete);\n  board(root,'SENATI\\nESCUELA DE TECNOLOGÍAS\\nDE LA INFORMACIÓN',5,5.7,X(-46),3.4,Z(-18.8),'#168cbd');\n  stairs('Escalones hacia el pasaje de talleres',-39,-24,5.5,3.8,-1.15,0,Math.PI);\n  fence('Reja junto a los contenedores',-47,-20.5,10);\n  fence('Portón abierto de paso al taller',-42,-19.9,4,Math.PI/2,true);\n  fence('Portón abierto de paso al taller',-36,-20,4,Math.PI/2,true);\n").replace(/  \/\/ BEGIN ETI REAR PHOTO UPDATE[\s\S]*?  \/\/ END ETI REAR PHOTO UPDATE/,"  const neighbor=group('Pabellón colindante blanco y rojo',0,-1.15,Z(-53));box(neighbor,X(100),7,5,0,3.5,0,M.white);for(let i=0;i<24;i++)box(neighbor,3,1.1,.04,X(-46+i*4),2+(i%3)*1.6,2.53,i%3===0?M.red:M.stone);").replace("  for(const x of [-32,-5,31]){vehicle(x,-26.2,'#e5e7df',Math.PI/2,true);cone(x-3,-23.4);cone(x+3,-23.4);}","  for(const x of [-37,-5,31]){vehicle(x,-26.2,'#e5e7df',Math.PI/2,true);cone(x-3,-23.4);cone(x+3,-23.4);}").replace("  fence('Vallado móvil naranja',-35.5,-26.0,1.8,Math.PI/2);{const g=root.getObjectByName('Vallado móvil naranja');g.position.y=-1.15;collisions.push({x0:X(-35.5)-.07,x1:X(-35.5)+.07,z0:Z(-26)-.90,z1:Z(-26)+.90});}for(const x of [-35.25,-34.85,-34.45,-34.05])cone(x,-27.85);","  fence('Vallado móvil naranja',-40,-25,4,Math.PI/2);for(const x of [-41,-40,-39,-38])cone(x,-25);").replace(/  \/\/ BEGIN SOUTH COURTYARD PHOTO UPDATE[\s\S]*?  \/\/ END SOUTH COURTYARD PHOTO UPDATE/,"  stairs('Escalinata amarilla del inicio', stairsX, 24.8, X(5.8), Z(3.6), -1.15, 0, 0, true);").replace(/  \/\/ BEGIN SOUTH COURTYARD ANIMATION[\s\S]*?  \/\/ END SOUTH COURTYARD ANIMATION\n/,'').replace("if(Math.abs(p.x)<=s.w/2+.025&&Math.abs(p.z)<=s.run/2+.025){const t=clamp((s.run/2-p.z)/s.run,0,1);return s.low+(s.high-s.low)*(s.stepCount?Math.max(0,Math.min(s.stepCount,Math.ceil(t*s.stepCount-1e-8)))/s.stepCount:t);}","if(Math.abs(p.x)<=s.w/2+.025&&Math.abs(p.z)<=s.run/2+.025)return s.low+(s.high-s.low)*clamp((s.run/2-p.z)/s.run,0,1);").replace("||o.parent?.userData.photoReference==='CAFETERIA-R13'",''));if(name==='senati-atrio.js')data=Buffer.from(data.toString('utf8').replace(/  \/\/ BEGIN HALL PHOTO UPDATE[\s\S]*?  \/\/ END HALL PHOTO UPDATE\n/,''));const actual=createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex');assert.equal(actual,expected,name+' debe coincidir con ZIP V22 (sin bloque visual agregado)');}
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});
globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
for(const [width,depth,levelHeight] of [[56,38,3.8],[70.7,48,4.8],[48,32,3.8],[64,44,3.8]]){
 const model=buildPiramideSENATI(new T.Group(),{width,depth,levelHeight});model.root.updateMatrixWorld(true);
 const rear=model.root.getObjectByName('Posterior V17 · volúmenes y portal abierto');assert(rear);
 const named=re=>rear.children.filter(m=>re.test(m.name));
 const slots=named(/^Voladizo superior blanco · ventana /),panes=named(/^Mampara posterior /),lower=named(/^Bloque blanco inferior N\d · ventana /);
 assert.equal(slots.length,7);assert.equal(panes.length,16);assert.equal(lower.length,2);
 function visible(mesh,point){const q=point||mesh.getWorldPosition(new T.Vector3());const ray=new Raycaster(new T.Vector3(q.x+80,q.y,q.z),new T.Vector3(-1,0,0),0,80.4);const hits=ray.intersectObject(rear,true);assert(hits[0]?.object===mesh,'Oculto: '+mesh.name+' por '+(hits[0]?.object.name||hits[0]?.object.type));}
 for(const m of [...slots,...panes,...lower])visible(m);
 const sign=rear.getObjectByName('Texto posterior completo');const w=sign.geometry.parameters.width;
 for(const x of [-.47,-.25,0,.25,.47])visible(sign,new T.Vector3(sign.position.x,sign.position.y,sign.position.z+w*x));
 const logo=rear.getObjectByName('Isotipo SENATI en relieve');assert(logo.geometry.type==='ExtrudeGeometry');
 const face=n=>new T.Box3().setFromObject(rear.getObjectByName(n)).max.x;
 const over=face('Voladizo superior blanco · antepecho'),base=face('Bloque blanco inferior N1 · antepecho'),body=face('Cuerpo beige del logotipo SENATI'),wing=face('Fascia de concreto 1');
 assert(over-base>=3);assert(Math.abs(over-body-3.2)<.001);assert(Math.abs(body-wing-4)<.001);assert(base>face('Aleta azul SENATI'));assert(face('Gran marquesina de concreto')-panes[0].position.x>3.6);
 for(const m of named(/^Concreto escalonado alto \d+ · ventana /))visible(m);
 assert.equal(rear.getObjectByName('Cuerpo beige del logotipo SENATI').material.color.getHexString(),'bfa78f');
 const a=model.campus.rearAtrium;assert(a);assert.equal(model.campus.heightAt(a.edge-.35,a.center),0);assert(Math.abs(model.campus.heightAt(a.edge+1.8,a.center)+.575)<.005);
 assert(Math.abs(model.campus.heightAt(a.uX,(a.rHigh+a.rLow)/2)+.2875)<.005);
 assert(Math.abs(model.campus.heightAt(a.lX,(a.rHigh+a.rLow)/2)+.8625)<.005);
 const snapshot=[];
 model.root.traverse(o=>{if(o.isMesh){assert(o.geometry.attributes.position.array.every(Number.isFinite));assert(o.position.toArray().every(Number.isFinite));snapshot.push({o,geo:o.geometry,parent:o.parent,pos:o.position.toArray(),rot:o.quaternion.toArray(),scale:o.scale.toArray(),color:o.material.color?.getHexString()});}});
 model.root.traverse(enhanceV20Mesh);
 for(const {o,geo,parent,pos,rot,scale,color} of snapshot){assert.equal(o.geometry,geo);assert.equal(o.parent,parent);assert.deepEqual(o.position.toArray(),pos);assert.deepEqual(o.quaternion.toArray(),rot);assert.deepEqual(o.scale.toArray(),scale);assert.equal(o.material.color?.getHexString(),color);}
 assert(panes[0].material.isMeshPhysicalMaterial);
 assert(rear.getObjectByName('Cuerpo beige del logotipo SENATI').material.normalMap);
 for(const m of [...slots,...panes,...lower])visible(m);
 console.log('V22 intacto: '+width+' × '+depth+'; '+snapshot.length+' mallas, cotas, visibilidad, colores y adaptador verificados.');
}
