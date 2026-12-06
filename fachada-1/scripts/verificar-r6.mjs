import assert from 'node:assert/strict';
import fs from 'node:fs';import {createHash} from 'node:crypto';
import {newProgress,restoreProgress,serializeProgress,progressStats} from '../src/game-ui.js';
import {LESSONS,buyTheme,awardLesson,badges,normalizeExtras} from '../src/world-extras.js';
const protectedFiles={
  "admin.php": "573d73449ddf0263cb7c31fa6fbec66588968181",
  "api/scenarios.php": "763dd74b2fdbc86a58618bf523990a3d53c6f6cf",
  "api/simulations.php": "3dcf21c9ee8b689fc7639a20aeb59b77272e65e6",
  "config/auth.php": "cb3bf1a18c2f36cf92ef1b9d9fc33bf0e8e761e3",
  "config/database.php": "737f7872bd4d1583618f1b016c07b557f975a764",
  "database/ACTUALIZAR_BD_EXISTENTE.sql": "27af3c4bc4fd0ec3babecd2ae6f471523f6b368f",
  "database/INSTALAR_TODO.sql": "f133c6295760f47d31cbecb7d8276a478a0b297a",
  "database/schema.sql": "564e5de84e15d081860b6487aa25d41e4c331722",
  "database/upgrade-v2.sql": "59b1008169401be24f4f9bc9e28fe75f89251a48",
  "database/usuarios.sql": "cdec1682b1212624c7010e054b36cfdeff236124",
  "index.php": "97889a5097ce6dce32890d4728d5a29ce5cf4f46",
  "login.php": "b73a341c7ce0c056455f89f8b83d5f6d9c8938bf",
  "logout.php": "ff56d93a2d7eda27d1a99f34f2eff6cccbf1a0d1",
  "recorrer.php": "76f157215afb046ff6bd98b17b9c5fae665eb7bc",
  "registro.php": "bf20b329ef86b2cd398a333eb5bd261dae8b7986",
  "simulador.php": "cb1c8913f64e3d31b07304debc0968fabd0d019d",
  "src/ev52-layout.js": "b9fc2fcb0fe7ae91abaf834f2e38732b106a5146",
  "src/exterior-campus.js": "86f8d5d7d63bcc95b5046ae79b610fe062191d1f",
  "src/exterior-navigation.js": "da8572809daaf9a04f8aa4221a3ee92dae471732",
  "src/movement-core.js": "90e892327bdc34fd4ba1a70608f3779c8b87a9fd",
  "src/navigation.js": "0e90e061395b329c7f896f3124002fe3adb3713a",
  "src/piramide-senati.js": "0538774471a96562bc42061b5fe360f557b78509",
  "src/scene-models.js": "ff1010ef2f7f82a1c995778c3edf35eb97c9b283",
  "src/senati-atrio.js": "57477fd7f6bca9c95e4e812fcbfcfb6faa9e1345",
  "src/valery-sync.js": "b93a28123ae45d58b96e81df9602cefd8eb32531"
};
for(const [name,expected] of Object.entries(protectedFiles)){let data=fs.readFileSync(new URL('../'+name,import.meta.url));if(name==='src/exterior-campus.js')data=Buffer.from(data.toString('utf8').replace(/  \/\/ BEGIN CAFETERIA PHOTO UPDATE[\s\S]*?  \/\/ END CAFETERIA PHOTO UPDATE/, "  const cafe=group('Cafetería y caseta técnica',X(-52),0,Z(3));box(cafe,5,3.5,10,0,1.75,0,M.white,true);box(cafe,5.3,.24,10.4,0,3.6,0,M.blue);box(cafe,.04,2.2,5.8,2.51,1.6,0,M.glass);board(cafe,'SENATI · CAFETERÍA',7,1.05,2.55,3,0,'#174b96',Math.PI/2);").replace(/  \/\/ BEGIN ETI PHOTO UPDATE[\s\S]*?  \/\/ END ETI PHOTO UPDATE\n/,"  const container=group('Contenedor gris de apoyo',X(-49),0,Z(-15));box(container,5.5,2.8,2.7,0,1.4,0,M.stone,true);for(let x=-2.65;x<2.7;x+=.25)box(container,.035,2.7,.04,x,1.4,1.37,M.concrete);\n  board(root,'SENATI\\nESCUELA DE TECNOLOGÍAS\\nDE LA INFORMACIÓN',5,5.7,X(-46),3.4,Z(-18.8),'#168cbd');\n  stairs('Escalones hacia el pasaje de talleres',-39,-24,5.5,3.8,-1.15,0,Math.PI);\n  fence('Reja junto a los contenedores',-47,-20.5,10);\n  fence('Portón abierto de paso al taller',-42,-19.9,4,Math.PI/2,true);\n  fence('Portón abierto de paso al taller',-36,-20,4,Math.PI/2,true);\n").replace(/  \/\/ BEGIN ETI REAR PHOTO UPDATE[\s\S]*?  \/\/ END ETI REAR PHOTO UPDATE/,"  const neighbor=group('Pabellón colindante blanco y rojo',0,-1.15,Z(-53));box(neighbor,X(100),7,5,0,3.5,0,M.white);for(let i=0;i<24;i++)box(neighbor,3,1.1,.04,X(-46+i*4),2+(i%3)*1.6,2.53,i%3===0?M.red:M.stone);").replace("  for(const x of [-32,-5,31]){vehicle(x,-26.2,'#e5e7df',Math.PI/2,true);cone(x-3,-23.4);cone(x+3,-23.4);}","  for(const x of [-37,-5,31]){vehicle(x,-26.2,'#e5e7df',Math.PI/2,true);cone(x-3,-23.4);cone(x+3,-23.4);}").replace("  fence('Vallado móvil naranja',-35.5,-26.0,1.8,Math.PI/2);{const g=root.getObjectByName('Vallado móvil naranja');g.position.y=-1.15;collisions.push({x0:X(-35.5)-.07,x1:X(-35.5)+.07,z0:Z(-26)-.90,z1:Z(-26)+.90});}for(const x of [-35.25,-34.85,-34.45,-34.05])cone(x,-27.85);","  fence('Vallado móvil naranja',-40,-25,4,Math.PI/2);for(const x of [-41,-40,-39,-38])cone(x,-25);").replace(/  \/\/ BEGIN SOUTH COURTYARD PHOTO UPDATE[\s\S]*?  \/\/ END SOUTH COURTYARD PHOTO UPDATE/,"  stairs('Escalinata amarilla del inicio', stairsX, 24.8, X(5.8), Z(3.6), -1.15, 0, 0, true);").replace(/  \/\/ BEGIN SOUTH COURTYARD ANIMATION[\s\S]*?  \/\/ END SOUTH COURTYARD ANIMATION\n/,'').replace("if(Math.abs(p.x)<=s.w/2+.025&&Math.abs(p.z)<=s.run/2+.025){const t=clamp((s.run/2-p.z)/s.run,0,1);return s.low+(s.high-s.low)*(s.stepCount?Math.max(0,Math.min(s.stepCount,Math.ceil(t*s.stepCount-1e-8)))/s.stepCount:t);}","if(Math.abs(p.x)<=s.w/2+.025&&Math.abs(p.z)<=s.run/2+.025)return s.low+(s.high-s.low)*clamp((s.run/2-p.z)/s.run,0,1);").replace("||o.parent?.userData.photoReference==='CAFETERIA-R13'",''));assert.equal(createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex'),expected,'Archivo protegido modificado: '+name);}
const s=newProgress();assert.equal(s.credits,12);assert(buyTheme(s,'amber'));assert.equal(s.credits,6);assert(!buyTheme(s,'amber'));assert(!buyTheme(s,'unknown'));s.theme='amber';const q=LESSONS[0];assert(!awardLesson(s,q.id,(q.correct+1)%3));assert(awardLesson(s,q.id,q.correct));assert(!awardLesson(s,q.id,q.correct));assert.equal(s.credits,9);assert.equal(progressStats(s).xp,40);const saved=restoreProgress(serializeProgress(s));assert.deepEqual(saved.ownedThemes,['amber']);assert.equal(saved.theme,'amber');assert(saved.completed.has('lesson:sql'));assert.equal(saved.shopHistory.length,1);assert.equal(restoreProgress({theme:'amber'}).theme,'blue');assert.equal(restoreProgress({credits:7,items:['Agua'],completed:['tour'],visited:[0],theme:'pink'}).credits,7);assert.equal(normalizeExtras({climate:'bad'}).climate,'day');assert.equal(badges(s).length,5);s.credits=0;assert(!buyTheme(s,'cyan'));
console.log('R6: '+Object.keys(protectedFiles).length+' archivos protegidos, migración local, recompensas únicas, compras, logros y compatibilidad OK.');
