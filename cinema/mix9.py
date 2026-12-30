"""La sieste. Partition originale et bruitages de synthèse."""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
R=48000
r,m=wavfile.read(sys.argv[1])
assert r==R
m=m.astype(float)/32768
out=np.zeros((round(29.6*R),2))
rng=np.random.default_rng(92)
for start,end,offset in [(0,13.7,0),(21.3,29.6,13.7)]:
 n=round((end-start)*R);x=np.arange(n)/R
 out[round(start*R):round(start*R)+n]=m[round(offset*R):round(offset*R)+n]*np.clip(np.minimum(x,end-start-x)*5,0,1)[:,None]*.55
def fx(at,d,amp,kind,f=100):
 x=np.arange(round(R*d))/R
 w=rng.normal(size=len(x))
 def noise(a,b):return sosfilt(butter(2,[a,b],fs=R,btype='bandpass',output='sos'),w)
 def tone(freq):return np.sin(2*np.pi*freq*x)
 env=np.sin(np.pi*x/d)
 if kind=='snore':
  g=tone(f+14*x)+.5*tone(2*f+28*x)+noise(220,780)*4
  y=g*(.63+.37*tone(23-6*x))*env**1.4
 if kind=='tap':y=(tone(f-140*x)+.3*tone(2*f))*np.exp(-25*x)
 if kind=='air':y=noise(700,3900)*env**2
 if kind=='bell':y=sum(tone(f*p) for p in (1,1.52,2.38,3.8))*np.exp(-14*x)
 if kind=='clang':y=(noise(2600,12500)+sum(tone(i) for i in rng.uniform(900,9800,40))*.11)*np.exp(-3.3*x)
 if kind=='snap':y=(noise(1200,8400)+.38*tone(f))*np.exp(-69*x)
 y*=np.clip(np.minimum(x,d-x)*3000,0,1)
 i=round(at*R);out[i:i+len(y)]+=amp*(y/max(abs(y)))[:,None]
for a in np.arange(.1,17.4,2.095):fx(a,1.04,.23,'snore',133)
for a in [2.14,2.7]:fx(a,.24,.31,'tap',370)
for a in np.arange(4,6.54,.19):fx(a,.18,.125,'air')
for j in range(19):fx(7.46+j*.12,.32,.17,'bell',1140+190*(j%2))
fx(12,1.61,.39,'clang')
for a in np.arange(14.3,16.3,.14):fx(a,.12,.1,'tap',790)
for a in rng.uniform(16.85,17.67,43):fx(a,.08,.08,'snap',1750)
for a,v in [(18.6,.48),(18.624,.31),(18.68,.17)]:fx(a,.14,v,'snap',780)
fx(18.76,.23,.22,'tap',660)
fx(19.53,.39,.2,'bell',895)
fx(24.68,1.25,.25,'snore',94)
fx(26.75,1.1,.14,'air')
fx(28.3,1,.25,'snore',94)
wavfile.write('mix9.wav',R,(np.tanh(out*1.6)*30500).astype('int16'))
