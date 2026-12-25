import test from 'node:test';import assert from 'node:assert';
import {price,refund,signToken,verifyToken,NonceStore} from '../lib/core.mjs';
test('pricing whole rupees',()=>{assert.equal(price(2,30),60);assert.equal(price(3,45),135)});
test('refund unused',()=>{assert.equal(refund(60,2,10),40);assert.equal(refund(60,2,30),0);assert.equal(refund(60,2,99),0)});
test('token sign/verify',()=>{const t=signToken({mid:'WM-01',exp:Date.now()+60000,nonce:'n1'},'s');assert.equal(verifyToken(t,'s').ok,true)});
test('tamper rejected',()=>{const t=signToken({mid:'WM-01',exp:Date.now()+60000},'s');assert.equal(verifyToken(t+'x','s').ok,false);assert.equal(verifyToken(t,'wrong').ok,false)});
test('expired rejected',()=>{const t=signToken({exp:Date.now()-1},'s');assert.equal(verifyToken(t,'s').reason,'expired')});
test('anti-replay nonce',()=>{const n=new NonceStore();assert.equal(n.claim('a'),true);assert.equal(n.claim('a'),false)});
import handler from '../api/session.js';
const mockRes=()=>{const r={code:200,body:null,setHeader(){},status(c){r.code=c;return r},json(b){r.body=b;return r}};return r};
test('api create+claim+replay rejected',async()=>{
 const r1=mockRes();await handler({method:'POST',headers:{},body:{action:'create',machineId:'WM-03',minutes:30}},r1);
 assert.equal(r1.body.payload.paid,90);assert.equal(r1.body.simulation,true);
 const r2=mockRes();await handler({method:'POST',headers:{},body:{action:'claim',token:r1.body.token}},r2);
 assert.equal(r2.body.unlocked,true);
 const r3=mockRes();await handler({method:'POST',headers:{},body:{action:'claim',token:r1.body.token}},r3);
 assert.equal(r3.code,409);assert.equal(r3.body.error,'replay-rejected')});
test('api rejects bad machine/minutes and GET',async()=>{
 const r=mockRes();await handler({method:'POST',headers:{},body:{action:'create',machineId:'XX',minutes:7}},r);assert.equal(r.code,400);
 const g=mockRes();await handler({method:'GET',headers:{},body:{}},g);assert.equal(g.code,405)});
test('refund uses session rate not reselected machine',()=>{
 // WM-03 Rs3/min, paid 90, used 10 -> refund 60 even if WM-01 (Rs2) reselected
 assert.equal(refund(90,3,10),60);assert.notEqual(refund(90,3,10),refund(90,2,10))});
