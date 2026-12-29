const {chromium}=require('playwright'),fs=require('fs');
const OUT='/tmp/w/cap3';fs.mkdirSync(OUT,{recursive:true});
const font=fs.readdirSync('/tmp/w/font').filter(f=>f.endsWith('.ttf')).map(f=>`@font-face{font-family:'Hanken Grotesk';font-weight:${f.match(/\d+/)[0]};src:url(data:font/ttf;base64,${fs.readFileSync('/tmp/w/font/'+f).toString('base64')})}`).join('');
module.exports=async(id,fn,{w=430,h=932,dsf=3}={})=>{
 const b=await chromium.launch({args:['--lang=es-MX'],env:{...process.env,LANGUAGE:'es_MX',LANG:'es_MX.UTF-8'}});const ctx=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:dsf,locale:'es-MX',timezoneId:'America/Monterrey',hasTouch:true,acceptDownloads:true});
 await ctx.route(/fonts\.googleapis/,r=>r.fulfill({contentType:'text/css',body:font}));
 const p=await ctx.newPage();p.setDefaultTimeout(8000);
 const lg=await (await fetch('http://localhost:3000/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:process.env.SEED_USER_EMAIL,password:process.env.SEED_USER_PASSWORD})})).json();
 await ctx.addInitScript(l=>{localStorage.setItem('auth_token',l.token);localStorage.setItem('user_data',JSON.stringify(l.user))},lg);
 const meta={};
 const k={p,ctx,meta,wait:ms=>p.waitForTimeout(ms),
  go:async u=>{await p.goto('http://localhost:4200'+u);await p.waitForLoadState('networkidle');await p.waitForTimeout(500);await k.clean()},
  clean:()=>p.evaluate(()=>{document.activeElement?.blur()}),
  shot:async(n,o={})=>{await p.addStyleTag({content:'*{caret-color:transparent!important}::-webkit-scrollbar{display:none}'}).catch(()=>{});await p.screenshot({path:`${OUT}/${id}-${n}.jpg`,type:'jpeg',quality:93,...o});meta[n]={...(meta[n]||{})}},
  rect:async(n,l,key)=>{const r=await l.boundingBox();(meta[n]=meta[n]||{})[key]=[r.x,r.y,r.width,r.height].map(v=>+v.toFixed(1))},
  el:async(n,l)=>{await l.screenshot({path:`${OUT}/${id}-${n}.png`})},
 };
 try{await fn(k)}catch(e){console.log(id,'ERR',e.message.slice(0,600));await p.screenshot({path:`${OUT}/${id}-ERR.jpg`,type:'jpeg'})}
 fs.writeFileSync(`${OUT}/${id}.json`,JSON.stringify(meta,null,1));await b.close();console.log(id,'ok');
};
