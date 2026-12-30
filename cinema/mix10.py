"""La mutation · prise Sound de 33 s et bruitages synchronisés."""
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
R=48000
r,m=wavfile.read(sys.argv[1])
assert r==R and m.shape==(33*R,2)
rng=np.random.default_rng(98)
u=np.arange(len(m))/R
level=.19/np.percentile(abs(m.astype(float)),99.8)
for a in [19.12,27.98]:
 level=level*(1-.82*np.exp(-((u-a)/.45)**2))
out=m*level[:,None]
def sound(at,d,gain,f,kind='step',pan=0):
 x=np.arange(round(d*R))/R
 noise=sosfilt(butter(2,[f,f*3],fs=R,btype='bandpass',output='sos'),rng.normal(size=len(x)))
 tone=lambda a:np.sin(2*np.pi*x*a)
 y=(tone(f-210*x)+.22*tone(2.4*f)+noise*.18)*np.exp(-24*x)
 if kind=='poc':y=(tone(f-105*x)+.62*tone(2.27*f)+.46*tone(4.21*f))*np.exp(-21*x)+noise*6*np.exp(-61*x)
 if kind=='air':y=noise*np.sin(np.pi*x/d)**2
 if kind=='chime':y=(tone(f)+.38*tone(f*2.013))*np.exp(-5*x)
 y*=np.clip(np.minimum(x,d-x)*4000,0,1)
 i=round(at*R)
 out[i:i+len(y)]+=gain*(y/max(abs(y)))[:,None]*[1-pan,1+pan]
sound(.3,1,.09,520,'air')
sound(1.34,.27,.25,180)
for a in np.arange(2.92,5.48,.315):sound(a,.18,.12,320,pan=-.3)
for j in range(13):sound(7.1+j*.104,.1,.10,690+j%2*90,pan=.2)
sound(8.67,.67,.085,790,'air')
for j in range(12):sound(9.43+j*.242,.14,.15,335+j%2*46)
sound(12.05,1.3,.15,670,'air',-.25)
sound(13.71,.34,.2,365)
sound(16.95,.85,.16,1300,'chime')
for a in [19.12,27.98]:
 sound(a-.34,.34,.18,630,'air')
 sound(a,.38,.7,159,'poc')
 sound(a+.021,.25,.32,99,'poc')
 sound(a+.22,.36,.086,520,'air')
sound(24.47,.38,.14,1800,'air')
for a in np.arange(24.74,27.92,.085):
 if not 26.03<a<26.28:sound(a,.079,.084,rng.uniform(1400,3000),'air')
sound(28.74,.44,.12,520,'air',-.3)
sound(29.56,.23,.2,464)
out*=np.minimum(1,(33-u)*4)[:,None]
wavfile.write('mix10.wav',R,(np.tanh(out*1.52)*30500).astype('int16'))
