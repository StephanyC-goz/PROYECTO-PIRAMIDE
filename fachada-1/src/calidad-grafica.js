/** Fase 2: render compartido, sin modificar geometría, colisiones o colores base. */
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {materialKind,applySurface} from './surface-pbr.js';
import {ContactPost} from './contact-post.js';
import {QUALITY_PRESETS,normalizeQuality,renderScale,nextAdaptive,LIGHTING} from './graphics-core.js';
export {QUALITY_PRESETS,normalizeQuality};
const KEY='senati3d.calidad-grafica',AUTO='senati3d.resolucion-adaptativa',AO='senati3d.contacto-visual';
const states=new WeakMap();
export function recommendedQuality({mobile=false}={}){return mobile?'equilibrado':'alto';}
function stored(key,fallback){try{return localStorage.getItem(key)??fallback;}catch{return fallback;}}
function save(key,value){try{localStorage.setItem(key,value);}catch{}}
export function getQuality(){return normalizeQuality(stored(KEY,recommendedQuality({mobile:window.innerWidth<750||!!window.matchMedia?.('(pointer: coarse)').matches}))); }
export function getAdaptive(){return stored(AUTO,'true')==='true';}
export function getContact(){return stored(AO,'false')==='true';}
export function setContact(renderer,value){const s=stateFor(renderer);s.contact=!!value;s.postFailed=false;if(!s.contact&&s.post){s.post.dispose();s.post=null;}save(AO,String(s.contact));}
function stateFor(renderer){
 if(!states.has(renderer))states.set(renderer,{key:'alto',adaptive:1,auto:getAdaptive(),frame:0,start:0,count:0,fps:0,lastScan:-Infinity,materialState:new WeakMap(),contact:getContact(),post:null,postFailed:false,environment:null,climate:'day',context:null,lastDpr:0});
 return states.get(renderer);
}
function setResolution(renderer,state){
 const size=renderer.getSize(new THREE.Vector2());
 const ratio=renderScale(QUALITY_PRESETS[state.key],window.devicePixelRatio||1,size.x,size.y,state.auto?state.adaptive:1);
 if(Math.abs(ratio-renderer.getPixelRatio())>.015)renderer.setPixelRatio(ratio);
 state.lastDpr=ratio;
}
function makeEnvironment(renderer,state,scene){
 if(state.environment||state.environmentFailed)return;
 let generator,room;
 try{
   generator=new THREE.PMREMGenerator(renderer);room=new RoomEnvironment();
   state.environment=generator.fromScene(room,.05);
   scene.environment=state.environment.texture;
 }catch(error){state.environmentFailed=true;console.warn('Reflejos ambientales no disponibles',error);}
 finally{room?.dispose();generator?.dispose();}
}
function refineMaterials(renderer,state,scene){
 const preset=QUALITY_PRESETS[state.key],max=renderer.capabilities.getMaxAnisotropy(),seen=new Set(),textures=new Set();
 scene.traverseVisible(obj=>{
   if(!obj.isMesh||!obj.material)return;
   for(const mat of Array.isArray(obj.material)?obj.material:[obj.material]){
     if(!mat||seen.has(mat))continue;seen.add(mat);
     const kind=materialKind(mat);let old=state.materialState.get(mat);
     if(kind&&!old){old={kind,normalMap:mat.normalMap,roughnessMap:mat.roughnessMap,normalScale:mat.normalScale.clone(),roughness:mat.roughness};state.materialState.set(mat,old);}
     if(old)applySurface(mat,old.kind,preset.bump,old);
     for(const key of ['map','normalMap','roughnessMap','bumpMap','aoMap']){
       const tex=mat[key];if(!tex||tex.isRenderTargetTexture||textures.has(tex))continue;textures.add(tex);
       const a=Math.min(max,preset.anisotropy);if(tex.anisotropy!==a){tex.anisotropy=a;tex.needsUpdate=true;}
     }
   }
 });
}
export function applyVisualClimate({renderer,scene,hemi,sun,fill},mode='day'){
 const state=stateFor(renderer),key=Object.hasOwn(LIGHTING,mode)?mode:'day',p=LIGHTING[key];state.climate=key;
 if(scene.background?.isColor)scene.background.setHex(p.sky);else scene.background=new THREE.Color(p.sky);
 if(scene.fog)scene.fog.color.copy(scene.background);
 if(hemi){hemi.color.setHex(key==='night'?0xaac6f8:0xf2f7ff);hemi.groundColor.setHex(p.ground);hemi.intensity=p.hemi;}
 if(sun){sun.color.setHex(p.sunColor);sun.intensity=p.sun;}
 if(fill)fill.intensity=p.fill;
 scene.environmentIntensity=QUALITY_PRESETS[state.key].environment*p.environment;
 renderer.shadowMap.needsUpdate=true;
}
export function applyGraphicsQuality(context,value,{persist=true}={}){
 const {renderer,sun,scene,shadowRadius=54}=context,key=normalizeQuality(value),preset=QUALITY_PRESETS[key],state=stateFor(renderer);
 state.context=context;state.key=key;state.adaptive=1;state.lastScan=-Infinity;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=preset.exposure;
 renderer.shadowMap.enabled=preset.enabled;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
 if(sun){
  sun.castShadow=preset.enabled;const max=renderer.capabilities.maxTextureSize||4096;
  const size=Math.max(512,Math.min(preset.shadow,max));
  if(sun.shadow.mapSize.x!==size||sun.shadow.mapSize.y!==size){sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(size,size);}
  sun.shadow.bias=-.00008;sun.shadow.normalBias=shadowRadius<10?.008:.024;sun.shadow.radius=2;
  const c=sun.shadow.camera;Object.assign(c,{left:-shadowRadius,right:shadowRadius,top:shadowRadius,bottom:-shadowRadius,near:.2,far:shadowRadius<10?35:190});c.updateProjectionMatrix();
  sun.shadow.needsUpdate=true;
 }
 if(key!=='rendimiento')makeEnvironment(renderer,state,scene);
 scene.environment=key==='rendimiento'?null:state.environment?.texture??null;
 scene.environmentIntensity=preset.environment*LIGHTING[state.climate].environment;
 setResolution(renderer,state);renderer.shadowMap.needsUpdate=true;if(persist)save(KEY,key);
 return key;
}
export function setAdaptiveResolution(renderer,value){
 const state=stateFor(renderer);state.auto=!!value;state.adaptive=1;save(AUTO,String(state.auto));setResolution(renderer,state);
}
export function renderEnhanced(renderer,scene,camera){
 const s=stateFor(renderer),now=performance.now(),p=QUALITY_PRESETS[s.key];
 if(!s.start)s.start=now;s.count++;s.frame++;
 if(now-s.start>=2000){
  s.fps=Math.round(s.count*1000/(now-s.start));s.count=0;s.start=now;
  if(s.auto&&document.visibilityState!=='hidden'){s.adaptive=nextAdaptive(s.adaptive,s.fps);setResolution(renderer,s);}
 }
 if(now-s.lastScan>=3500){refineMaterials(renderer,s,scene);setResolution(renderer,s);s.lastScan=now;}
 if(renderer.shadowMap.enabled&&s.frame%p.shadowEvery===0)renderer.shadowMap.needsUpdate=true;
 const usePost=s.contact&&!s.postFailed&&s.key!=='rendimiento'&&s.adaptive>=.79&&camera.isPerspectiveCamera;
 if(usePost){try{if(!s.post)s.post=new ContactPost();s.post.render(renderer,scene,camera);}catch(error){s.postFailed=true;s.post?.dispose();s.post=null;console.warn('Oclusión desactivada:',error);renderer.setRenderTarget(null);renderer.render(scene,camera);}}
 else renderer.render(scene,camera);
 return {fps:s.fps,scale:s.lastDpr,adaptive:s.adaptive,contact:usePost&&!s.postFailed};
}
export function mountGraphicsQuality({container,renderer,sun,scene,shadowRadius=54,onChange}){
 const context={renderer,sun,scene,shadowRadius};let current=getQuality();
 const field=document.createElement('label');field.className='graphics-quality-control';field.htmlFor='senati-graphics-quality';
 const title=document.createElement('span');title.className='graphics-quality-title';title.textContent='Calidad visual · Fase 2+';
 const select=document.createElement('select');select.id='senati-graphics-quality';select.setAttribute('aria-label','Calidad gráfica del escenario 3D');
 for(const [id,preset] of Object.entries(QUALITY_PRESETS)){const option=document.createElement('option');option.value=id;option.textContent=preset.label;select.append(option);}
 const caption=document.createElement('small');caption.className='graphics-quality-caption';caption.textContent='PBR procedural, reflejos y sombras; el relieve no altera el modelo.';
 const autoLabel=document.createElement('label');autoLabel.style.cssText='display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px';const auto=document.createElement('input');auto.type='checkbox';auto.checked=getAdaptive();autoLabel.append(auto,document.createTextNode('Resolución adaptativa (más FPS)'));
 const contactLabel=document.createElement('label');contactLabel.style.cssText=autoLabel.style.cssText;const contact=document.createElement('input');contact.type='checkbox';contact.checked=getContact();contact.id='senati-contact-visual';contactLabel.append(contact,document.createTextNode('Oclusión de contacto (experimental)'));
 field.append(title,select,caption);if(container)container.append(field,autoLabel,contactLabel);
 contact.addEventListener('change',()=>setContact(renderer,contact.checked));
 const apply=value=>{current=applyGraphicsQuality(context,value);select.value=current;if(onChange)onChange(current);return current;};
 select.addEventListener('change',()=>apply(select.value));auto.addEventListener('change',()=>setAdaptiveResolution(renderer,auto.checked));apply(current);
 return {select,apply,get value(){return current;}};
}
/** Dibujo procedural de baldosas sin recursos externos, compartido por las losas. */
let sharedFloorMap=null;
export function createPolishedFloorTexture(){
  if(typeof document==='undefined')return null;
  // Reusar un solo mapa GPU al recrear escenas, evita duplicar texturas por planta.
  if(sharedFloorMap)return sharedFloorMap;
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  if(!ctx)return null;
  ctx.fillStyle='#e8edf3';ctx.fillRect(0,0,256,256);
  // Piezas cuadradas con juntas discretas: acabado limpio estilo videojuego.
  for(let y=0;y<256;y+=64)for(let x=0;x<256;x+=64){
    ctx.fillStyle=((x+y)/64)%2===0?'#e7ebf0':'#edf1f5';
    ctx.fillRect(x+2,y+2,60,60);
    ctx.fillStyle='rgba(255,255,255,0.17)';
    ctx.fillRect(x+3,y+3,58,2);
  }
  ctx.strokeStyle='rgba(74,97,123,.19)';ctx.lineWidth=2;
  for(let k=0;k<=256;k+=64){
    ctx.beginPath();ctx.moveTo(k,0);ctx.lineTo(k,256);ctx.stroke();
    ctx.beginPath();ctx.moveTo(0,k);ctx.lineTo(256,k);ctx.stroke();
  }
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;
  map.repeat.set(5,5);
  map.anisotropy=8;
  sharedFloorMap=map;
  return sharedFloorMap;
}
