"""La fourmi · musique 24 s, livres 9 s et bruitages communs 7 s."""
import sys
import numpy as np
from scipy.io import wavfile
def read(file):
    rate,x=wavfile.read(file)
    assert rate==48000
    return x.astype(float)/32768
music,fx=map(read,sys.argv[1:3])
out=np.zeros((round(29.6*48000),2))
def put(source,a,b,start,gain,speed=1):
    raw=source[round(a*48000):round(b*48000)]
    index=np.arange(0,len(raw),speed)
    sample=np.stack([np.interp(index,np.arange(len(raw)),ch) for ch in raw.T],axis=1)
    n=round(start*48000)
    env=np.minimum(1,np.minimum(index,len(raw)-index)/280)
    out[n:n+len(index)]+=gain*sample*env[:,None]
foley=read(sys.argv[3])
put(music,0,15.2,0,.68)
put(music,15.2,24,20.8,.68)
for start in (4.43,8):
    put(fx,5.51,6.32,start,2.4)
    for i in range(6):
        put(fx,6.37,7.36,start+.54+i*.25,5.5,1.45+.2*(i%3))
put(fx,3.13,3.69,3.14,1.65)
put(fx,7.78,8.52,6.82,1.75,.84)
def pop(t,v):put(foley,2.85,3.3,t,2.8,v)
def air(t,v):put(foley,.28,.8,t,2.5,v)
for i in [2.77,6.47,9.95,12.41,13.8,15.14]:air(i,1.23)
for i,v in [(10.45,1.65),(14.59,1.3),(18.46,.77),(26.21,1.58)]:pop(i,v)
for i in range(11):put(foley,5.02,5.36,23.74+i*.142,1.3,1.54+.29*(i%2))
out[-14400:]*=np.linspace(1,0,14400)[:,None]
wavfile.write('mix3.wav',48000,(np.tanh(out*1.35)*30600).astype('int16'))
