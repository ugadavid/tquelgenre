"""Lecture clandestine · musique 23 s, livres 9 s et bruitages communs 7 s."""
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
def pop(t,v):put(foley,2.85,3.3,t,2.8,v)
def air(t,v):put(foley,.28,.8,t,2.5,v)
put(music,0,14.05,0,.74)
put(music,14.05,23,20.65,.74)
for i in [1.32,2.4,5.6,10.1,10.34,19.65]:put(fx,5.56,6.32,i,2.3,1.35)
for start in [6.25,11]:
    for i in range(13):put(foley,5.02,5.36,start+i*.16,1.12,1.44+.17*(i%2))
for i in [9.07,9.69,9.9,19.65,25.15]:air(i,1.25)
for i,v in [(8.2,1.48),(11.98,1.53),(18.32,1.72),(23.16,1.2),(26.42,1.58)]:pop(i,v)
put(fx,.45,.97,20.0,2,.97)
out[-14400:]*=np.linspace(1,0,14400)[:,None]
wavfile.write('mix6.wav',48000,(np.tanh(out*1.35)*30600).astype('int16'))
