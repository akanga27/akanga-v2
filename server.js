import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
const app = express();
app.use(cors());
app.use(express.json());
function headers(path, method='GET', body=''){
  const ts = Date.now().toString();
  const sign = crypto.createHmac('sha256', process.env.BITGET_SECRET_KEY).update(ts+method+path+body).digest('base64');
  return {'ACCESS-KEY':process.env.BITGET_API_KEY,'ACCESS-SIGN':sign,'ACCESS-PASSPHRASE':process.env.BITGET_PASSPHRASE,'ACCESS-TIMESTAMP':ts,'Content-Type':'application/json'};
}
app.get('/api/balance', async (req,res)=>{
  try{
    const path='/api/v3/account/assets';
    const r=await fetch('https://api.bitget.com'+path,{headers:headers(path)});
    const d=await r.json(); res.json(d);
  }catch(e){res.json({ok:false,error:e.message});}
});
app.get('/',(req,res)=>res.send('AKANGA BACKEND OK'));
app.listen(10000,()=>console.log('RUNNING'));
