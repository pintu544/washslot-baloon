import crypto from 'node:crypto';
export const MACHINES=[
 {id:'WM-01',name:'Washing Machine 1',floor:'Ground',rate:2,status:'free'},
 {id:'WM-02',name:'Washing Machine 2',floor:'Ground',rate:2,status:'free'},
 {id:'WM-03',name:'Washing Machine 3',floor:'1st Floor',rate:3,status:'free'},
 {id:'DR-01',name:'Dryer 1',floor:'Ground',rate:2,status:'free'}];
export const price=(rate,mins)=>Math.round(rate*mins);
export const refund=(paid,rate,usedMins)=>Math.max(0,paid-Math.ceil(rate*Math.max(0,usedMins)));
const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
export function signToken(payload,secret){
 const body=b64(payload);
 const sig=crypto.createHmac('sha256',secret).update(body).digest('base64url');
 return `${body}.${sig}`;
}
export function verifyToken(token,secret,now=Date.now()){
 const [body,sig]=String(token||'').split('.');
 if(!body||!sig) return {ok:false,reason:'malformed'};
 const exp=crypto.createHmac('sha256',secret).update(body).digest('base64url');
 if(sig.length!==exp.length||!crypto.timingSafeEqual(Buffer.from(sig),Buffer.from(exp))) return {ok:false,reason:'bad-signature'};
 let p; try{p=JSON.parse(Buffer.from(body,'base64url'))}catch{return{ok:false,reason:'bad-payload'}}
 if(p.exp<now) return {ok:false,reason:'expired',payload:p};
 return {ok:true,payload:p};
}
export class NonceStore{constructor(){this.used=new Set()} claim(n){if(this.used.has(n))return false;this.used.add(n);return true}}
