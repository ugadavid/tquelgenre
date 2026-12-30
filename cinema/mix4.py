"""Après-midi · musique 26 s et effets communs aux films."""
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
put(music,0,15.55,0,.7)
put(music,15.55,26,19.15,.7)
for i,h in enumerate([2.15,5.1,8.05,9.82,11.2,12.33,13.21,13.94,14.55,15.08]):
    put(foley,.28,.8,h-(.65 if i<4 else .31),1.9,1.3 if i<4 else 2)
    put(foley,2.85,3.3,h-.045,2.8,1.35 if i%2 else .98)
for i in range(10):put(foley,5.02,5.36,15.9+i*.16,1.25,1.6+i%2*.25)
put(foley,.28,.8,17.63,2.4)
put(fx,.66,1.12,18.22,2,.92)
for h in (20.72,20.98,24.1,27.18):put(foley,2.85,3.3,h,2.7,1.32)
put(foley,.28,.8,26.64,2)
out[-18000:]*=np.linspace(1,0,18000)[:,None]
wavfile.write('mix4.wav',48000,(np.tanh(out*1.35)*30600).astype('int16'))
