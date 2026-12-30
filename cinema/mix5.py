"""Le concert clandestin · musique originale 22 s, effets communs 7 s."""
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
from pathlib import Path
from scipy.signal import resample_poly
def labo(name):
    path=Path(__file__).resolve().parents[1]/'swipe/labo/assets/sounds'/name
    pcm=np.fromfile(path,dtype='<i2').astype(float)/32768
    return np.repeat(resample_poly(pcm,2,1)[:,None],2,axis=1)
put(music,0,13.2,0,.75)
put(music,13.2,22,20.8,.61)
for i in range(10):put(fx,5.02,5.36,11.3+i*.14,1.3,1.6)
for start in (13.26,13.56,13.8):put(fx,.28,.8,start,2.4,1.12)
put(fx,.28,.8,17.03,1.2,1.38)
poc=labo('poc-437739036f.pcm')
start=round(17.5*48000)
assert not out[start:start+len(poc)].any()
out[start:start+len(poc)]=poc
put(fx,5.02,5.36,19.24,2.2,.9)
drums=labo('drums-3e6efa8582.pcm')
for i in range(4):put(drums,0,1.45,23.48+i*1.45,.46)
out[-12000:]*=np.linspace(1,0,12000)[:,None]
assert np.max(np.abs(out))<1
wavfile.write('mix5.wav',48000,np.rint(out*32768).astype('<i2'))
