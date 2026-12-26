const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:256,height:256}});await p.goto('file:///tmp/w/s/logo.html');await p.screenshot({path:'/tmp/w/logo.png'});await b.close();
const l=await(await fetch('http://localhost:3000/auth/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:process.env.SEED_USER_EMAIL,password:process.env.SEED_USER_PASSWORD})})).json();
const f=new FormData();f.append('file',new Blob([require('fs').readFileSync('/tmp/w/logo.png')],{type:'image/png'}),'logo.png');
const r=await fetch('http://localhost:3000/schools/1/logo',{method:'POST',headers:{authorization:'Bearer '+l.token},body:f});console.log('logo',r.status)})()
