const {chromium}=require('playwright'),{spawn,execFile}=require('child_process'),fs=require('fs'),{promisify}=require('util');const ex=promisify(execFile);
const O='/tmp/w/out2';fs.mkdirSync(O,{recursive:true});const q=process.argv.slice(2);
const work=async()=>{const b=await chromium.launch();let id;while(id=q.shift()){const t0=Date.now();const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('http://localhost:4300/v2/video.html?v='+id);await p.evaluate(()=>window.ready);
 const I=await p.evaluate(()=>info());fs.writeFileSync(`${O}/${id}.json`,JSON.stringify(I));await ex('/tmp/v/ve/bin/python',['/tmp/w/v2/audio.py',id,O]).then(r=>console.log(r.stdout));
 const n=Math.round(I.dur*30);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-i',`${O}/${id}.wav`,'-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','fast','-crf','16','-threads','2','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',`${O}/${id}.mp4`],{stdio:['pipe','inherit','inherit']});
 const c=await p.context().newCDPSession(p);
 for(let i=0;i<n;i++){await p.evaluate(t=>seek(t),i/30);const {data}=await c.send('Page.captureScreenshot',{format:'jpeg',quality:95,optimizeForSpeed:true});if(!ff.stdin.write(Buffer.from(data,'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));await p.close();console.log(id,n,'cuadros',((Date.now()-t0)/1000).toFixed(0)+'s')}await b.close()};
Promise.all([1,2,3,4].map(work));
