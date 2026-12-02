// Fase 3: interacción de proximidad, independiente de Three.js y del guardado del escenario.
export function nearestInteraction(items,x,z,floor){
 let best=null,bestScore=Infinity;
 for(const item of items){
  if(!item||item.floor!==floor||item.disabled)continue;
  const d=Math.hypot(x-item.x,z-item.z),range=item.range??1.8;
  if(!Number.isFinite(d)||d>range)continue;
  const score=d/range+(item.priority??0)*.08;
  if(score<bestScore){best=item;bestScore=score;}
 }
 return best;
}
export function campusInteractions(root){
 const result=[];if(!root)return result;
 root.updateWorldMatrix(true,true);
 root.traverse(o=>{
  if(!o.isGroup)return;
  const name=o.name||'';let kind,title,body;
  if(name==='Banca de granito oscuro'){kind='bench';title='Banca de descanso';}
  else if(/Zona de seguridad|Señal de salida|Punto de reunión/i.test(name)){kind='info';title='Señalización del campus';body='Identifica los puntos de reunión y sigue las indicaciones del personal en una emergencia. Este recorrido es una simulación educativa, no un plano de evacuación certificado.';}
  else if(/Gabinete rojo e hidrante|Papelera exterior|Caseta con puertas/i.test(name)){kind='info';title=name;body=/Gabinete/.test(name)?'Equipo de protección contra incendios. No lo manipules sin capacitación y autorización.':'Elemento de servicio del campus. Consulta al personal responsable antes de utilizarlo.';}
  if(!kind)return;
  const p=o.getWorldPosition(o.position.clone());
  result.push({kind,title,body,x:p.x,y:p.y,z:p.z,yaw:o.rotation.y||0,floor:0,range:kind==='bench'?2.3:2.6,priority:kind==='bench'?1:2,object:o});
 });
 return result;
}
export function doorCandidates(building,floor){
 if(!building)return [];
 return (building.classroomDoors||[]).filter(d=>d.floor===floor).map(d=>({kind:'door',title:d.open?'Cerrar puerta del aula':'Abrir puerta del aula',x:d.x,z:d.z,floor,range:1.8,door:d}));
}
export function liftCandidates(building,floor){
 return (building?.elevatorsByFloor?.(floor)||[]).map(lift=>({kind:'lift',title:'Elegir piso del ascensor',x:lift.x,z:lift.accessZ,floor,range:2.2,lift}));
}
export function floorChoices(count,current){
 return Array.from({length:count},(_,i)=>({key:String(i+1),label:'Piso '+(i+1)+(i===current?' (actual)':''),value:i,disabled:i===current}));
}
export function doorCanToggle(door,x,z){
 return !door.open||Math.abs(x-door.x)>door.halfWidth+.30||Math.abs(z-door.z)>.55;
}
export const COMPUTER_TASKS=Object.freeze([
 {key:'1',label:'Fundamentos de redes',question:'¿Qué dispositivo conecta redes diferentes?',answers:['Router','Teclado','Monitor'],correct:0,detail:'Un router dirige paquetes entre redes.'},
 {key:'2',label:'Programación',question:'¿Qué estructura permite repetir instrucciones?',answers:['Variable','Bucle','Comentario'],correct:1,detail:'Un bucle repite instrucciones mientras se cumpla una condición.'},
 {key:'3',label:'Seguridad digital',question:'¿Cuál es la mejor práctica para una cuenta?',answers:['Compartir la clave','Reutilizar una contraseña','Usar contraseña única y segundo factor'],correct:2,detail:'Una contraseña única y el segundo factor reducen el riesgo de acceso no autorizado.'}
]);
// Panel de teclado: no necesita salir de pointer lock ni interrumpe la cámara del editor.
export function createInteractionPanel(onChange=()=>{}){
 let active=null,element=null;
 function ensure(){
  if(element)return element;
  element=document.createElement('section');element.hidden=true;element.setAttribute('role','dialog');element.setAttribute('aria-label','Interacción del campus');element.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(440px,90vw);max-height:80vh;overflow:auto;background:#10243b;color:#f2f7ff;border:1px solid #547fa8;border-radius:16px;padding:20px;box-shadow:0 18px 70px #0008;z-index:99999;font:15px/1.5 system-ui,sans-serif;';
  document.body.append(element);return element;
 }
 function close(){if(!active)return false;active=null;if(element)element.hidden=true;onChange(false);return true;}
 function open(title,body,choices=[],callback=()=>{}){
  active={choices,callback};const el=ensure();el.replaceChildren();
  const h=document.createElement('h2');h.textContent=title;h.style.cssText='margin:0 0 10px;font-size:21px';el.append(h);
  const p=document.createElement('p');p.textContent=body;el.append(p);
  for(const choice of choices){const row=document.createElement('div');row.textContent=choice.key+' · '+choice.label;row.style.cssText='padding:10px;margin:5px 0;border-radius:8px;background:#203d59;'+(choice.disabled?'opacity:.45':'');el.append(row);}
  const hint=document.createElement('small');hint.textContent='Pulsa la tecla indicada · Q para cerrar';el.append(hint);el.hidden=false;onChange(true);
 }
 function handle(e){
  if(!active)return false;
  const key=String(e.key||'').toLowerCase();if(key==='escape'){close();return false;}
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return true;
  if(key==='q'){close();return true;}
  const choice=active.choices.find(c=>c.key===key&&!c.disabled);
  if(choice){const cb=active.callback;close();cb(choice.value??choice.key);}
  return true;
 }
 function computer(title='Computadora del aula'){
  open(title,'Selecciona una actividad de aprendizaje.',COMPUTER_TASKS, key=>{
   const task=COMPUTER_TASKS.find(t=>t.key===key);if(!task)return;
   open(task.label,task.question,task.answers.map((label,i)=>({key:String(i+1),label,value:i})),i=>{
    open(i===task.correct?'Respuesta correcta':'Revisa tu respuesta',task.detail,[{key:'1',label:'Otra actividad'}],()=>computer(title));
   });
  });
 }
 return {open,close,handle,computer,get active(){return !!active;}};
}
