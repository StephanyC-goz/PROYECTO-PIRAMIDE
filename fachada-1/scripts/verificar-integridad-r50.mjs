import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pushSnapshot,samplePeer,createNetworkClock} from '../src/network-social-r45.js';
const manifest=JSON.parse(readFileSync(new URL('./integridad-r50.json',import.meta.url),'utf8'));
for(const [file,expected] of Object.entries(manifest.files)){
 const bytes=readFileSync(new URL('../'+file,import.meta.url));
 const actual=createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
 assert.equal(actual,expected,'Integridad R49: '+file);
}
const list=[];const p=(seen,x,yaw)=>({seen,x,y:0,z:0,yaw,floor:0,speed:x});
pushSnapshot(list,p(10,0,3.1),10);pushSnapshot(list,p(11,4,-3.1),11);
for(const delay of [.3,.36,.85]){const result=samplePeer(list,p(11,4,0),10.5+delay,delay);assert(Math.abs(result.x-2)<1e-6);assert(Math.abs(Math.abs(result.yaw)-Math.PI)<.05);}
const clock=createNetworkClock();clock.observe(10,-5,10000);assert.equal(clock.latency,null);
for(const path of ['../.htaccess','../config/.htaccess','../database/.htaccess','../scripts/.htaccess'])assert(readFileSync(new URL(path,import.meta.url),'utf8').includes('Require all denied'));
console.log('R50: '+Object.keys(manifest.files).length+' blobs protegidos; interpolación y controles Apache estáticos OK.');
