import test from 'node:test';import assert from 'node:assert';
import {price,refund,signToken,verifyToken,NonceStore} from '../lib/core.mjs';
test('pricing whole rupees',()=>{assert.equal(price(2,30),60);assert.equal(price(3,45),135)});
test('refund unused',()=>{assert.equal(refund(60,2,10),40);assert.equal(refund(60,2,30),0);assert.equal(refund(60,2,99),0)});
test('token sign/verify',()=>{const t=signToken({mid:'WM-01',exp:Date.now()+60000,nonce:'n1'},'s');assert.equal(verifyToken(t,'s').ok,true)});
test('tamper rejected',()=>{const t=signToken({mid:'WM-01',exp:Date.now()+60000},'s');assert.equal(verifyToken(t+'x','s').ok,false);assert.equal(verifyToken(t,'wrong').ok,false)});
test('expired rejected',()=>{const t=signToken({exp:Date.now()-1},'s');assert.equal(verifyToken(t,'s').reason,'expired')});
test('anti-replay nonce',()=>{const n=new NonceStore();assert.equal(n.claim('a'),true);assert.equal(n.claim('a'),false)});
