# voz.py: sintetiza las lineas, revisa con Whisper, recorta pausas y saca tiempos por palabra
import sherpa_onnx as s, soundfile as sf, numpy as np, os, sys, json, glob, inspect, re
from concurrent.futures import ThreadPoolExecutor
S='/tmp/v/m/sherpa-onnx-supertonic-3-tts-int8-2026-05-11/';W='/tmp/v/m/sherpa-onnx-whisper-small/'
st=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=4,supertonic=s.OfflineTtsSupertonicModelConfig(S+'duration_predictor.int8.onnx',S+'text_encoder.int8.onnx',S+'vector_estimator.int8.onnx',S+'vocoder.int8.onnx',S+'tts.json',S+'unicode_indexer.bin',S+'voice.bin'))))
g1=lambda p:glob.glob(W+p)[0]
kw={}

print('timestamps',kw)
r=s.OfflineRecognizer.from_whisper(encoder=g1('*encoder.int8.onnx'),decoder=g1('*decoder.int8.onnx'),tokens=g1('*tokens.txt'),language='es',num_threads=4,**kw)
L=json.load(open(sys.argv[1]));O=sys.argv[2];os.makedirs(O,exist_ok=True);out={}
only=sys.argv[3:]
for k,(sid,sp,t) in L.items():
    if only and k not in only: continue
    g=s.GenerationConfig();g.sid=sid;g.num_steps=16;g.speed=sp;g.silence_scale=.2;g.extra={'lang':'es'}
    a=st.generate(t,g);x=np.array(a.samples,dtype=np.float32);sr=a.sample_rate
    h=int(.01*sr);n=len(x)//h;e=np.sqrt((x[:n*h].reshape(n,h)**2).mean(1));on=e>.012*max(1,e.max()/.3)
    i0=max(0,on.argmax()-3);i1=min(n,n-on[::-1].argmax()+8);keep=np.zeros(n,bool);keep[i0:i1]=1
    i=i0;gaps=[]
    while i<i1:
        if not on[i]:
            j=i
            while j<i1 and not on[j]: j+=1
            if j<i1 and (j-i)>12: gaps.append((round(float(i-i0)*.01,2),int(j-i)*10))
            if j<i1 and j-i>34: keep[i+17:j-17]=0
            i=j
        else: i+=1
    y=np.concatenate([x[q*h:(q+1)*h] for q in range(n) if keep[q]]);f=int(.008*sr);y[:f]*=np.linspace(0,1,f);y[-f*4:]*=np.linspace(1,0,f*4)
    y*=.12/np.sqrt((y[np.abs(y)>.01]**2).mean())
    sf.write(f'{O}/{k}.wav',y,sr);q=r.create_stream();q.set_option('max_tokens_per_second','14');q.accept_waveform(sr,y);r.decode_stream(q);R=q.result
    out[k]=dict(dur=len(y)/sr,asr=R.text,tok=list(R.tokens),ts=list(R.timestamps))
    print(k,sid,'%.2f'%(len(y)/sr),'pausas(ms)',gaps,'|',R.text,flush=True)
old=json.load(open(O+'/v.json')) if os.path.exists(O+'/v.json') else {}
old.update(out);json.dump(old,open(O+'/v.json','w'),ensure_ascii=False)
