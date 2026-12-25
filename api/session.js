import crypto from 'node:crypto';
import {MACHINES,price,signToken,verifyToken,NonceStore} from '../lib/core.mjs';
const secret=process.env.TOKEN_SECRET||'baloon-demo-secret-change-me';
const nonces=globalThis.__nonces||(globalThis.__nonces=new NonceStore());
const hits=globalThis.__hits||(globalThis.__hits=new Map());
const rateOk=ip=>{const now=Date.now(),a=(hits.get(ip)||[]).filter(t=>now-t<60000);a.push(now);hits.set(ip,a);return a.length<=60};
export default async function handler(req,res){
 if(!rateOk(req.headers['x-forwarded-for']?.split(',')[0]||'local'))return res.status(429).json({error:'rate-limited'});
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST')return res.status(405).json({error:'POST only'});
 const {action,machineId,minutes,token}=req.body||{};
 if(action==='create'){
  const m=MACHINES.find(x=>x.id===machineId);
  const mins=Number(minutes);
  if(!m||![15,30,45,60].includes(mins))return res.status(400).json({error:'invalid machine/minutes'});
  const payload={mid:m.id,mins,paid:price(m.rate,mins),nonce:crypto.randomUUID(),iat:Date.now(),exp:Date.now()+mins*60000+120000};
  return res.json({token:signToken(payload,secret),payload,simulation:true,payment:'mock-upi-simulation'});
 }
 if(action==='claim'){
  const v=verifyToken(token,secret);
  if(!v.ok)return res.status(401).json({error:v.reason});
  if(!nonces.claim(v.payload.nonce))return res.status(409).json({error:'replay-rejected'});
  return res.json({unlocked:true,payload:v.payload});
 }
 return res.status(400).json({error:'unknown action'});
}
