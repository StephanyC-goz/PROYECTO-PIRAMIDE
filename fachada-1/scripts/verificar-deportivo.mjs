import assert from 'node:assert/strict';
import * as THREE from 'three';
import {buildCampusExterior} from '../src/exterior-campus.js';
import {createMatch} from '../src/football-r22.js';
import {newProgress,restoreProgress,serializeProgress} from '../src/game-ui.js';
const reward=newProgress();reward.completed.add('football-r22');reward.credits+=3;const persisted=restoreProgress(serializeProgress(reward));assert(persisted.completed.has('football-r22'));assert.equal(persisted.credits,15);
import {campusInteractions} from '../src/interaction-core.js';
const ctx=new Proxy({}, {get:(o,k)=>o[k]??(()=>{}),set:(o,k,v)=>(o[k]=v,true)});globalThis.document={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
const m=createMatch({duration:2});m.start(0);for(let i=0;i<50;i++)m.step(.02);assert(m.kick({x:0,z:0,human:true},1,0,1));assert.equal(m.state.shots,1);m.state.ball.x=14.99;m.state.ball.z=0;m.state.ball.vx=10;assert.equal(m.step(.02),'goal');assert.equal(m.state.score[0],1);assert.equal(m.state.ball.x,0);for(let i=0;i<120;i++)m.step(.02);assert(m.state.finished);assert(!m.kick({x:0,z:0},1,0));
for(const [width,depth] of [[56,38],[48,32],[64,44]]){
 const site=buildCampusExterior(new THREE.Group(),{width,depth}),root=site.root,point=(x,z)=>({x:x*width/56,z:z*depth/38});
 assert.equal(root.getObjectByName('Vía principal y campo deportivo R22').userData.visualRevision,'SPORTS-R22');assert(root.getObjectByName('Campo de fútbol SENATI R22'));assert(root.getObjectByName('Portón deportivo abierto R22'));assert(root.getObjectByName('Balón físico R22'));assert.equal(root.children.filter(o=>o.name.startsWith('Taller industrial R22 ')).length,3);
 for(let x=61.7;x<114;x+=.1)assert(site.canWalk(point(x,-25.2),point(x+.1,-25.2),.18),'Vía central '+x);
 for(let z=-28.2;z>-34;z-=.075)assert(site.canWalk(point(74.5,z+.075),point(74.5,z),.18),'Entrada campo '+z);
 assert(!site.canWalk(point(85,-30.4),point(85,-31),.18),'Muro campo sólido');assert(!site.canWalk(point(100,-6.6),point(100,-5.8),.18),'Límite extensión');const arrival=root.getObjectByName('Punto de llegada campo R22.2');assert(arrival);assert(site.canWalk(arrival.position,arrival.position,.18),'Llegada segura');for(let x=72;x<74.5;x+=.075)assert(site.canWalk(point(x,-25.2),point(x+.075,-25.2),.18),'Ruta llegada');for(let z=-25.2;z>-28.2;z-=.075)assert(site.canWalk(point(74.5,z),point(74.5,z-.075),.18),'Ruta desde llegada al portón');assert(campusInteractions(root).some(a=>a.football));assert(root.userData.football.inside({...point(86,-39),floor:0}));root.userData.tickCafeR16(1000);const gate=root.getObjectByName('Portón deportivo abierto R22');for(let time=1050;time<=1750;time+=50)gate.userData.updateGate(time,{...point(80,-25),floor:0});assert(!site.canWalk(point(74.5,-30.6),point(74.5,-31),.18),'Portón cerrado');gate.userData.updateGate(1800,{...point(74.5,-30.5),floor:0});assert(site.canWalk(point(74.5,-30.6),point(74.5,-31),.18),'Portón abre por proximidad');
}
console.log('R22: física de balón, gol, reloj, reinicio, sector, entrada y vía en tres escalas OK.');