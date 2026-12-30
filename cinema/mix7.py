"""Cinéma clandestin · musique 21 s, popcorn et effets communs 7 s chacun."""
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
put(music,0,12.4,0,.74)
put(music,12.4,21,21,.74)
put(fx,1.35,2.4,4,.85)
pop(9.73,1.2)
put(fx,2.51,5.6,10.64,.52)
air(11.04,1.24)
air(11.37,1.55)
for i in range(34):
    landing=10.72+.018*i+2.17+(i*13%31)*.118
    put(fx,3.98,4.23,landing-.04,.18,1.17+.12*(i%6))
for i in range(17):
    put(foley,5.02,5.36,12.51+i*.19,1.2,1.6+i%2*.22)
for i in range(3):put(foley,5.02,5.36,18.64+i*.149,1.25,1.65)
put(fx,2.53,2.96,20.15,1.23,.86)
put(fx,1.53,2.23,20.34,.66,1.34)
for i in range(4):
    pop(24.98+i*.81,1.5)
    put(fx,2.97,3.25,25.69+i*.81,.38,1.35)
out[-14400:]*=np.linspace(1,0,14400)[:,None]
wavfile.write('mix7.wav',48000,(np.tanh(out*1.35)*30600).astype('int16'))
