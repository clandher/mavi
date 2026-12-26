import numpy as np,json,sys,wave
SR=48000
id=sys.argv[1]; I=json.load(open(f'/tmp/w/out/{id}.json')); D=I['dur']; bt=I['bt']; N=int(D*SR); F=id.split('-')[0]
k=['cobranza','deudores','pago','radar','ficha','torneo','descuento','numeros'].index(F); A=I['A']; rng=np.random.default_rng(k*2+A)
L=np.zeros((N+SR*4,2)); 
def put(x,t,g=1,pan=0):
    i=int(t*SR); 
    if i<0 or i>=len(L): return
    x=x[:len(L)-i]; L[i:i+len(x),0]+=x*g*np.cos((pan+1)*np.pi/4)*1.2; L[i:i+len(x),1]+=x*g*np.sin((pan+1)*np.pi/4)*1.2
T=lambda d:np.arange(int(d*SR))/SR
f=lambda m:440*2**((m-69)/12)
def lp(x,fc):
    X=np.fft.rfft(x); w=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/np.sqrt(1+(w/fc)**6),len(x))
def bp(x,a,b):
    X=np.fft.rfft(x); w=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X*((w>a)&(w<b)),len(x))
def kick():
    t=T(.32); return np.sin(2*np.pi*(46*t+ 95/28*(1-np.exp(-28*t))))*np.exp(-11*t)
def hat(d=.05): t=T(d*2); return bp(rng.standard_normal(len(t)),7000,15000)*np.exp(-t/d*2.4)
def clap():
    t=T(.22); e=np.exp(-t*24)+.6*np.exp(-((t-.012)%.012)*300)*(t<.036); return bp(rng.standard_normal(len(t)),900,6500)*e
def keys(m,d):
    t=T(d+.9); fr=f(m); x=sum(np.sin(2*np.pi*fr*h*(1+dt)*t+h)*a*np.exp(-t*(1.0+h*.7)) for h,a in((1,1),(2,.32),(3,.12),(4,.05)) for dt in(-.0012,.0013)); return x*np.minimum(1,t/.008)*np.minimum(1,np.maximum(0,(d+.9-t)/.5))*.5
def pluck(m): t=T(.5); fr=f(m); return (np.sin(2*np.pi*fr*t)+.4*np.sin(4*np.pi*fr*t)*np.exp(-t*14))*np.exp(-t*9)*np.minimum(1,t/.003)
def bass(m,d): t=T(d); fr=f(m); x=np.sin(2*np.pi*fr*t)+.22*np.sin(4*np.pi*fr*t)+.08*np.sin(6*np.pi*fr*t); return x*np.minimum(1,t/.008)*np.minimum(1,(d-t)/.04)*np.exp(-t*1.1)
P=[[(0,[0,3,7,10]),(-4,[0,4,7,11]),(3,[0,4,7,11]),(-2,[0,4,7,9])],[(0,[0,4,7,11]),(-3,[0,3,7,10]),(-7,[0,4,7,11]),(-5,[0,4,7,9])],[(0,[0,3,7,10]),(5,[0,3,7,10]),(-4,[0,4,7,11]),(-2,[0,4,7,9])],[(0,[0,4,7,9]),(2,[0,3,7,10]),(-3,[0,3,7,10]),(-7,[0,4,7,11])]][(k+(0 if A else 2))%4]
root=[57,55,58,53,56,54,57,52][k]+(0 if A else 1)
drop,go=I['drop'],I['go']; duck=np.ones(len(L))
end=28
music=L; 
for bar in range(7):
    r,ch=P[bar%4]; b=bar*4
    if b>=24: r,ch=P[0]
    for m in ch:
        if A: put(keys(root+r+m+(0 if root+r+m>54 else 12),bt*3.6),b*bt+rng.uniform(0,.012),.105,rng.uniform(-.4,.4))
        else:
            for s in ([0,1.5,3] if b>=drop and b<24 else [0]): put(keys(root+r+m+(0 if root+r+m>54 else 12),bt*(1.1 if b>=drop and b<24 else 3.4)),(b+s)*bt,.088,rng.uniform(-.5,.5))
    if b<24:
        for s,d in ([(0,1.4),(1.5,.45),(2.5,1.2)] if A else [(0,.7),(.75,.6),(1.5,.4),(2.25,.6),(3,.8)]):
            if b+s>=drop: put(bass(root+r-24+(12 if root+r-24<28 else 0),d*bt),(b+s)*bt,.34)
        for s in range(8 if A else 16):
            q=b+s*(.5 if A else .25)
            if q>=drop and q<go and rng.random()<(.42 if A else .33): put(pluck(root+12+r+ch[rng.integers(4)]),q*bt,.07,rng.uniform(-.7,.7)); 
kt=[]
for i in range(int(drop),24):
    if A:
        if i%4 in(0,) or (i%4==2): put(kick(),i*bt,.55); kt.append(i*bt)
        if i%4==3 and i%8==7: put(kick(),(i+.5)*bt,.4)
        if i%2==1: put(clap(),i*bt,.16)
        put(hat(),(i+.5)*bt,.10,.2)
        if rng.random()<.5: put(hat(.03),(i+.75)*bt,.05,-.3)
    else:
        put(kick(),i*bt,.6); kt.append(i*bt)
        if i%2==1: put(clap(),i*bt,.2)
        for s in(.25,.5,.75): put(hat(.03 if s!=.5 else .07),(i+s)*bt,.05 if s!=.5 else .12,.25)
if not A:
    for i in range(0,int(drop)): put(hat(.03),(i+.5)*bt,.06)
# bombeo y eco
for t0 in kt:
    i=int(t0*SR); n=int(.2*SR); duck[i:i+n]=np.minimum(duck[i:i+n],np.linspace(.72,1,n))
L*=duck[:,None]
e=int(bt*.75*SR); wet=np.zeros_like(L); 
for j,g in((1,.16),(2,.08),(3,.04)): wet[e*j:]+=L[:-e*j,::(-1 if j%2 else 1)]*g
wet=np.stack([bp(wet[:,c],350,6000) for c in(0,1)],1); L=L+wet
M=L; L=np.zeros_like(M)
def whoosh():
    t=T(.5); x=rng.standard_normal(len(t)); return (bp(x,400,2200)*np.exp(-((t-.2)/.09)**2)+bp(x,2000,7000)*np.exp(-((t-.27)/.07)**2)*.5)
def tap(): t=T(.09); return np.sin(2*np.pi*(1500*np.exp(-t*30)+500)*t)*np.exp(-t*70)+.5*bp(rng.standard_normal(len(t)),2500,8000)*np.exp(-t*160)
def tick(): t=T(.05); return np.sin(2*np.pi*2300*t)*np.exp(-t*150)
def ding(): t=T(1.4); return sum(np.where(t>=d,np.sin(2*np.pi*f(m)*(t-d))*np.exp(-np.maximum(0,t-d)*5),0)+.25*np.where(t>=d,np.sin(4*np.pi*f(m)*(t-d))*np.exp(-np.maximum(0,t-d)*9),0) for m,d in((root+24,0),(root+31,.1)))
def hit(): t=T(.4); return np.sin(2*np.pi*(52*t+3*(1-np.exp(-30*t))))*np.exp(-9*t)+.12*bp(rng.standard_normal(len(t)),300,3000)*np.exp(-t*45)
last={}
for t,kk in sorted(I['cues']):
    if kk in last and t-last[kk]<.06: continue
    last[kk]=t
    if kk=='whoosh': put(whoosh(),t-.2 if t>.2 else t,.20)
    elif kk=='tap': put(tap(),t,.34)
    elif kk=='key': put(tick(),t,.13)
    elif kk=='ding': put(ding(),t+.1,.17)
    elif kk=='hit': put(hit(),t,.42)
    elif kk=='hit2': put(hit(),t,.25)
X=(M*.9+L)[:N]; fo=int(.9*SR); X[-fo:]*=np.linspace(1,0,fo)[:,None]**1.5; X=np.tanh(X*1.15); X/=np.abs(X).max()/.89
w=wave.open(f'/tmp/w/out/{id}.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((X*32767).astype('<i2').tobytes())
