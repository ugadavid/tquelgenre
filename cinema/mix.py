"""Deux prises originales Sound, musique 20 s et bruitages 7 s, stéréo 48 kHz."""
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
put(music,0,11.86,0,.78)
put(music,11.86,20,18.43,.79)
def swish(t,g=3,v=1):put(fx,.28,.8,t,g,v)
def pop(t,g=3,v=1):put(fx,2.85,3.3,t,g,v)
def tap(t,g=3,v=1):put(fx,5.02,5.36,t,g,v)
for i in range(7):tap(1.72+i*.26,.85,1.66+.16*(i%2))
pop(3.91,2,1.28)
swish(7.23)
swish(10.47,3,.72)
pop(11.76,3,.72)
pop(16.1,1.7,1.4)
swish(16.9,1.6,.47)
pop(18.36,3.1,1.15)
tap(19.89,3.6,.88)
swish(21.86,2)
for i in range(9):tap(25.59+i*.146,1.4,1.62+.23*(i%2))
pop(27,3,.89)
for i in range(10):tap(27.54+i*.144,1.8-i*.15,1.6+.24*(i%2))
out=np.tanh(out*1.12)
wavfile.write('mix.wav',48000,(out*30600).astype('int16'))
