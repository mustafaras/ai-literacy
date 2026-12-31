"""Müzik ve efektlerin çalgı kayıtlarını hazırlar → src/ses/calgi.json
Kaynak (npm pack ile, CC-BY 3.0): @audio-samples/piano-velocity3 (Salamander Grand Piano, Alexander Holm),
tonejs-instrument-cello-mp3 ve tonejs-instrument-harp-mp3 (tonejs-instruments, N. Brosowsky).
Kullanım: python tools/calgi.py <piyano/package/audio> <çello/package> <arp/package>   (numpy, scipy, librosa, ffmpeg)"""
import base64,json,subprocess,sys
from pathlib import Path
import numpy as np,librosa
from scipy.signal import butter,sosfiltfilt
SR=44100;PI,CE,AR=map(Path,sys.argv[1:4]);NOTA={n:i for i,n in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}
midi=lambda a:12*(int(a[-1])+1)+NOTA[a[:-1].replace('s','#')]
oku=lambda f:librosa.load(f,sr=SR,mono=True)[0]
suz=lambda x,f,t:sosfiltfilt(butter(2,f,t,fs=SR,output='sos'),x)
def son(x,s,cik):
    n=int(s*SR);x=x[:n].copy();k=min(len(x),int(cik*SR));x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2;return x
def olcek(x,tepe):return x*(tepe/max(1e-9,np.abs(x).max()))
def uzat(x,sure,pencere=.32,tohum=0):
    """Tayfı dondurmadan uzatma: her pencerede genlik korunur, evre rastgeledir; iki kulak ayrı evre alır."""
    r=np.random.default_rng(tohum);w=int(pencere*SR)//2*2;h=w//2;W=np.sin(np.pi*(np.arange(w)+.5)/w);n=int(sure*SR);o=np.zeros((2,n+w));x=np.pad(x,(w//2,w));k=(len(x)-w-1)/max(1,n/h)
    for i in range(n//h):
        p=int(i*k);A=np.abs(np.fft.rfft(x[p:p+w]*W))
        for c in (0,1):o[c,i*h:i*h+w]+=np.fft.irfft(A*np.exp(2j*np.pi*r.random(len(A))))*W
    return o[:,:n]
def mp3(x,kb):
    x=np.atleast_2d(x);p=subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(SR),'-ac',str(len(x)),'-i','-','-b:a',f'{kb}k','-f','mp3','-'],input=x.T.astype(np.float32).tobytes(),capture_output=True,check=True);return base64.b64encode(p.stdout).decode()
D={'piyano':{},'yayli':{},'cello':{},'arp':{}}
for a in ['A1','C2','D#2','F#2','A2','C3','D#3','F#3','A3','C4','D#4','F#4','A4','C5','D#5','F#5','A5','C6','D#6']:
    x=oku(PI/f'{a}v3.ogg');b=np.argmax(np.abs(x)>.02*np.abs(x).max());x=x[max(0,b-int(.004*SR)):]
    m=midi(a);x=suz(x,min(9000,1500+m*55),'low')  # keçe: tiz çekiç sesi yumuşar
    D['piyano'][m]=mp3(olcek(son(x,9 if m<60 else 6.5,3.5),.5),56)
for i,a in enumerate(['C2','G2','D3','A3','E4','A4']):
    x=oku(CE/f'{a}.mp3');x=x[int(.45*SR):-int(.5*SR)];y=uzat(x,13,tohum=i);y=np.stack([suz(suz(c,2600,'low'),45,'high') for c in y]);n=int(3.2*SR);e=np.sin(np.linspace(0,np.pi/2,n))**2;y[:,:n]*=e;y[:,-n:]*=e[::-1];D['yayli'][midi(a)]=mp3(olcek(y,.5),64)
for a in ['C3','G3','D4','A4']:
    x=suz(oku(CE/f'{a}.mp3'),4200,'low');n=int(.7*SR);x[:n]*=np.sin(np.linspace(0,np.pi/2,n))**2;D['cello'][midi(a)]=mp3(olcek(son(x,3.4,1.2),.5),56)
for a in ['G3','D4','A4','E5','B5','D6']:
    x=oku(AR/f'{a}.mp3');b=np.argmax(np.abs(x)>.03*np.abs(x).max());D['arp'][midi(a)]=mp3(olcek(son(suz(x[max(0,b-150):],7000,'low'),3.2,2),.5),56)
f=Path(__file__).resolve().parent.parent/'src/ses/calgi.json';f.write_text(json.dumps(D,separators=(',',':'))+'\n');print({k:len(v) for k,v in D.items()},round(f.stat().st_size/1e6,2),'MB')
