"""Le canapé · prises Sound de 24 s et 9 s, puis bruitages de La fraise."""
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
put(music,0,14,0,.68)
put(music,14,24,19.6,.68)
for i in [1.32,3.15]:
    put(fx,.64,1.2,i,1.9,.8)
    put(fx,1.25,1.85,i+.26,1.3,1.16)
def pop(t,v):put(foley,2.85,3.3,t,2.6,v)
def air(t,v):put(foley,.28,.8,t,2.3,v)
air(4,1)
put(fx,1.85,2.48,6.21,1.7,.64)
pop(7.14,.86)
for i in range(2):
    put(fx,.68,1.1,7.85+i*.22,1.65,1.2+i*.45)
    pop(12.6+i*.16,1.25+i*.3)
for i in range(8):put(foley,5.02,5.36,8.85+i*.27,1.15,1.44+.23*(i%2))
air(11.76,1.45)
pop(12.18,1.47)
put(fx,5.14,5.47,14.95,6,.86)
put(fx,5.14,5.47,15.46,6,1.17)
air(17.75,.68)
put(fx,4.2,6.58,18.38,2.15,.88)
for i in range(2):pop(19.12+.24*i,1.45+.32*i)
for i in [20.35,25.5]:air(i,.9)
for i in [22.29,25.04,27.44]:pop(i,1.28)
out[-24000:]*=np.linspace(1,0,24000)[:,None]
wavfile.write('mix2.wav',48000,(np.tanh(out*1.25)*30600).astype('int16'))
