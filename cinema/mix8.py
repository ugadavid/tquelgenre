"""La triche · musique 22 s, papier 9 s et bruitages communs 7 s."""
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
put(music,0,13.92,0,.7)
put(music,13.92,22,21.52,.7)
for i in range(4):put(fx,5.56,6.32,1.51+i,2.2,1.18)
for i in range(11):put(foley,5.02,5.36,4.47+i*.14,1.08,1.51+.2*(i%2))
pop(6.09,1.58)
for i in (6.85,7.19,7.9):air(i,1.02)
put(fx,.45,.97,8.43,2.3,.97)
pop(10.43,1.58)
for i in range(5):
    put(fx,5.56,6.32,14.31+i*.92,2.8,1.06+.13*i)
    put(foley,5.02,5.36,14.65+i*.92,1.5,1.32)
pop(19.09,.86)
air(23.03,1.25)
air(25.3,1.36)
pop(26.19,1.23)
out[-14400:]*=np.linspace(1,0,14400)[:,None]
wavfile.write('mix8.wav',48000,(np.tanh(out*1.35)*30600).astype('int16'))
