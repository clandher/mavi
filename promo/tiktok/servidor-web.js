const http=require('http'),fs=require('fs'),p=require('path');const R='/tmp/w/web/browser';
const T={'.js':'text/javascript','.css':'text/css','.html':'text/html','.ico':'image/x-icon'};
http.createServer((q,s)=>{let f=p.join(R,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(R)||!fs.existsSync(f)||fs.statSync(f).isDirectory())f=R+'/index.html';s.writeHead(200,{'content-type':T[p.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s)}).listen(4200);
