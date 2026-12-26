# Audio v2: voz + cama suave + golpes cortos de madera y papel + firma sonora. Uso: audio.py <id> <carpeta>
import numpy as np,json,sys,wave,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
SR=48000;ID,O=sys.argv[1:3];I=json.load(open(f'{O}/{ID}.json'));D=I['dur'];N=int(D*SR);rng=np.random.default_rng(7)
def bus(): return np.zeros((N+SR*3,2))
def put(b,x,t,g=1,pan=0):
    i=int(t*SR);o=0
    if i<0:o=-i;i=0
    x=x[o:o+len(b)-i];a=(pan+1)*np.pi/4;b[i:i+len(x),0]+=x*g*np.cos(a)*1.414;b[i:i+len(x),1]+=x*g*np.sin(a)*1.414
T=lambda d:np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def filt(x,lo=None,hi=None,o=2):
    if lo:x=sosfilt(butter(o,lo,'hp',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(o,hi,'lp',fs=SR,output='sos'),x)
    return x
def fin(x,d=.01): n=int(d*SR);x[-n:]*=np.linspace(1,0,n);return x
def madera(f,d=.16):   # bloque de madera: modos que se apagan rápido, sin ruido
    t=T(d);x=np.sin(2*np.pi*f*t)*np.exp(-t*42)+.42*np.sin(2*np.pi*f*2.57*t+.3)*np.exp(-t*85)+.16*np.sin(2*np.pi*f*4.9*t)*np.exp(-t*170);return fin(x*np.minimum(1,t/.0012))
def marimba(m,d=1.6):
    t=T(d);f=hz(m);x=np.sin(2*np.pi*f*t)*np.exp(-t*3.6)+.26*np.sin(2*np.pi*f*3.99*t)*np.exp(-t*15)+.06*np.sin(2*np.pi*f*9.9*t)*np.exp(-t*45);return fin(x*np.minimum(1,t/.0025),.1)
def felpa(m,d):         # piano apagado
    t=T(d+1.4);f=hz(m);x=sum(a*np.sin(2*np.pi*f*h*t*(1+.00012*h*h)+h)*np.exp(-t*(.9+.55*h)) for h,a in((1,1),(2,.3),(3,.1),(4,.035)));return x*np.minimum(1,t/.012)*np.minimum(1,np.maximum(0,(d+1.4-t)/1.1))
def bajo(m,d):
    t=T(d);f=hz(m);x=np.sin(2*np.pi*f*t)+.18*np.sin(4*np.pi*f*t);return x*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.15)*np.exp(-t*.8)
def pelota(g=1):        # toque de balón: cuerpo grave y corto
    t=T(.22);return fin((np.sin(2*np.pi*(78*t+2.2*(1-np.exp(-t*38))))*np.exp(-t*21)+.22*madera(430,.22)[:len(t)])*g)
def papel():
    x=0;d=.26;t=T(d);n=filt(rng.standard_normal(len(t)),1500,5200,3);e=np.sin(np.pi*np.clip(t/d,0,1))**2;x=n*e*.5;return x
def lapiz():
    d=.11;t=T(d);return filt(rng.standard_normal(len(t)),1200,3400,3)*np.sin(np.pi*t/d)**2*.35
def gota(i):
    f=[620,840,730,980][i];t=T(.13);return fin(np.sin(2*np.pi*(f*t+f*1.1*t*t*2.2))*np.exp(-t*34)*np.minimum(1,t/.004))
voz,cama,sfx,fir=bus(),bus(),bus(),bus();V=json.load(open('/tmp/w/v2/voz/v.json'))
marcas=[(k,t) for k,t in I['T0'].items()]+[('c1',I['c1'])]
for k,t in marcas:
    x,sr=sf.read(f'/tmp/w/v2/voz/{k}.wav');x=resample_poly(x,160,147);x=filt(x,75)
    pres=filt(x,2200,6500,1);x=x+.12*pres
    e=np.sqrt(np.maximum(1e-9,sosfilt(butter(1,14,fs=SR,output='sos'),x*x)));g=np.minimum(1,(.13/np.maximum(e,.13))**.45);x=x*g
    x*=.135/np.sqrt((x[np.abs(x)>.01]**2).mean());put(voz,x,t)
BT=60/92;F=I['fin'];n=int(F/BT);r0=50 # re
AC=[(0,[12,16,19,23]),(-3,[12,15,19,22]),(-7,[12,16,19,23]),(-5,[12,14,19,21])]
for b in range(0,n,4):
    r,ch=AC[(b//4)%4];t=b*BT
    for j,m in enumerate(ch): put(cama,felpa(r0+r+m,min(BT*3.4,max(.3,F-t))),t+j*.018,.085,[-.4,.3,-.2,.45][j])
    if t>=I['T0'].get('a3',I['T0'].get('b3',0))-1.2:
        for s,d in((0,1.6),(2.5,1.1)):
            if t+s*BT<F-.3:put(cama,bajo(r0+r-12,d*BT),t+s*BT,.17)
        for s,k in((.5,1),(1.5,2),(2,3),(3,2),(3.5,1)):
            if t+s*BT<F-.5:put(cama,marimba(r0+r+ch[k]+12,.9),t+s*BT,.05,.35*(-1)**k)
for t,k,g in I['cues']:
    p=rng.uniform(-.18,.18)
    if k[:3]=='toc':put(sfx,madera([520,640,760,900][int(k[3])-1]),t,.2*g,p)
    elif k=='tecla':put(sfx,madera(1080,.07),t,.12*g,p)
    elif k=='papel':put(sfx,papel(),t-.05,.24*g,p)
    elif k=='lapiz':put(sfx,lapiz(),t,.3*g,p)
    elif k[:4]=='gota':put(sfx,gota(int(k[4])),t,.15*g,p*2)
# firma: tres rebotes y remate, uno por letra
for q,m,g in zip(I['toques'],(69,74,76,81),(1,.82,.7,.9)):
    put(fir,pelota(),F+q,.42*g);put(fir,marimba(m,2.4),F+q,.3*g);put(fir,marimba(m-12,2.0),F+q,.1*g)
for j,m in enumerate((38,50,57,62,66)):put(fir,felpa(m,2.0),F+I['toques'][3]+.02*j,.11 if j else .2,[0,-.3,.3,-.15,.2][j])
# sala corta, limpia
t=T(1.1);ir=np.stack([filt(rng.standard_normal(len(t)),220,3800)*np.exp(-t*6.5) for _ in range(2)],1);ir/=np.sqrt((ir**2).sum(0))
sala=lambda x,w:x+w*np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1)
e=np.abs(voz).max(1);w=int(.12*SR);e=np.convolve(e,np.ones(w)/w,'same');duck=1-.45*np.clip(e/.05,0,1)
mix=sala(voz,.045)+sala(cama,.3)*duck[:,None]*.6+sala(sfx,.12)*1.7+sala(fir,.22)*np.maximum(.55,duck)[:,None]
mix=mix[:N];n=int(.5*SR);mix[-n:]*=(np.linspace(1,0,n)**1.5)[:,None];mix/=max(1,np.abs(mix).max()/.95)
sf.write(f'{O}/{ID}.wav',mix,SR,subtype='PCM_16')
q=lambda x,a,b:20*np.log10(np.sqrt((x[int(a*SR):int(b*SR)]**2).mean())+1e-9)
print(ID,'voz %.1f cama %.1f sfx %.1f firma %.1f dB'%(q(voz,0,F),q(cama*duck[:,None]*.8,0,F),q(sfx,0,F),q(fir,F,D)))
