/** Build alternativo ESM sin npm: comparte exactamente el motor Three.js del V16.
 * Para reconstrucciones posteriores con Node + red: npm ci && npm run build.
 * Este script está vinculado al bundle original V16; no usar con otros hashes.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const assets=path.join(root,'public/assets'), chunks=path.join(assets,'chunks');
const old='piramide-senati-hzO1iCkK.js', oldPath=path.join(chunks,old), dir=path.join(chunks,'posterior-v17');
const names={Box3:'Pn',BoxGeometry:'Ei',BufferGeometry:'Ie',CanvasTexture:'pn',CircleGeometry:'Pr',Color:'se',ConeGeometry:'Wi',CylinderGeometry:'kn',ExtrudeGeometry:'Ra',Float32BufferAttribute:'pe',Group:'Ce',IcosahedronGeometry:'Ca',InstancedMesh:'Nu',MathUtils:'su',Mesh:'oe',MeshBasicMaterial:'ln',MeshPhysicalMaterial:'yr',MeshStandardMaterial:'mn',Path:'xc',PlaneGeometry:'en',RingGeometry:'Pa',Shape:'Fl',SphereGeometry:'Dr',TorusGeometry:'La',Vector3:'O'};
const marker='/*POSTERIOR_V17_SHARED_THREE*/';
let lib=fs.readFileSync(oldPath,'utf8');
if(!lib.includes(marker))fs.writeFileSync(oldPath,lib+'\n'+marker+'\nexport{'+Object.entries(names).map(([name,id])=>id+' as __v17_'+name).join(',')+'};\n');
fs.mkdirSync(dir,{recursive:true});
const shim='export{'+Object.keys(names).map(n=>'__v17_'+n+' as '+n).join(',')+'}from"../'+old+'";\nexport const DoubleSide=2,RepeatWrapping=1000,SRGBColorSpace="srgb",ACESFilmicToneMapping=4,PCFSoftShadowMap=2;\n';
fs.writeFileSync(path.join(dir,'three-shared.js'),shim);
for(const file of ['piramide-senati.js','senati-atrio.js','exterior-campus.js','ev52-layout.js','calidad-grafica.js']){
 const s=fs.readFileSync(path.join(root,'src',file),'utf8').replace(/from\s+['"]three['"]/g,"from './three-shared.js'");
 fs.writeFileSync(path.join(dir,file),s);
}
for(const f of ['editor.js','simulator.js','recorrer.js','exterior-preview.js','multiplayer-three.js']){
 const p=path.join(assets,f);let s=fs.readFileSync(p,'utf8');
 if(s.includes('posterior-v17/piramide-senati.js'))continue;
 if(f==='multiplayer-three.js'){
  const m=s.match(/\bv as (\w+)/);if(!m)throw Error('Modelo multiplayer no encontrado');
  s=s.replace(',v as '+m[1],'');fs.writeFileSync(p,'import{buildPiramideSENATI as '+m[1]+'}from"./chunks/posterior-v17/piramide-senati.js";'+s);continue;
 }
 let alias;
 s=s.replace(/import\{([^}]+)\}from"\.\/chunks\/piramide-senati-hzO1iCkK\.js";/,(whole,items)=>{
  const parts=items.split(',');const item=parts.find(x=>/^v as /.test(x));if(!item)throw Error('Export v ausente: '+f);alias=item.slice(5);
  return 'import{'+parts.filter(x=>x!==item).join(',')+'}from"./chunks/'+old+'";';
 });
 if(!alias)throw Error('Import del modelo no localizado: '+f);
 fs.writeFileSync(p,'import{buildPiramideSENATI as '+alias+'}from"./chunks/posterior-v17/piramide-senati.js";'+s);
}
console.log('OK: cinco puntos de entrada apuntan al modelo posterior actualizado y comparten Three.js del V16.');
