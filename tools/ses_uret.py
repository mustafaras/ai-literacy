"""Anlatıcının ham sesini üretir; yarıda kalırsa kaldığı yerden sürer. Ardından tools/ses_hizala.py çalıştırılır.
Erkek: Trendyol-TTS (MIT, VoxCPM2 tabanlı) · Kadın: EMA Lightning (Apache 2.0). İkisi de yapay sestir, gerçek bir kişinin sesi değildir.
Kurulum: pip install voxcpm soundfile  |  pip install ema-lightning soundfile   (ayrı sanal ortam)
Kullanım: python tools/ses_uret.py erkek <ham klasörü> [sahne.adım ...]   BOLUM=7-belediye yalnız o bölüm   MODEL=<Trendyol-TTS klasörü> · TOHUM=1"""
import os,sys,time
from pathlib import Path
import numpy as np,soundfile as sf,torch
sys.path.insert(0,str(Path(__file__).parent));from ses_metin import DOSYA,oku,parcala,okunus
torch.set_num_threads(int(os.environ.get('CEKIRDEK','4')));TOHUM=int(os.environ.get('TOHUM','1'));SR=48000
ses,ham,*yalniz=sys.argv[1:];ham=Path(ham);(ham/ses).mkdir(parents=True,exist_ok=True)
if ses=='erkek':
    if not hasattr(torch.jit,'script'):torch.jit.script=lambda f=None,**k:f
    from voxcpm.core import VoxCPM
    M=VoxCPM.from_pretrained(os.environ.get('MODEL','Trendyol/Trendyol-TTS'),load_denoiser=False,optimize=False);R=str(Path(__file__).parent/'ses_referans.wav')  # üretilmiş yapay ses; bütün parçalar aynı kişiden çıksın diye
    def soyle(t):torch.manual_seed(TOHUM);return np.asarray(M.generate(text=t,reference_wav_path=R,cfg_value=2.0,inference_timesteps=10,max_len=1200)).squeeze().astype(np.float32)
else:
    from ema_lightning import EMA
    M=EMA()
    def soyle(t):return M.say(okunus(t),seed=TOHUM-1,speed=.94).audio
t0=time.time();top=0
for d in (os.environ['BOLUM'].split(',') if os.environ.get('BOLUM') else DOSYA):
    for k,m in oku(d).items():
        if yalniz and k not in yalniz:continue
        for i,(t,_,_) in enumerate(parcala(m)):
            y=ham/ses/f'{k}~{i}.flac'
            if y.exists() and not yalniz:continue
            a=soyle(t);g=y.with_suffix('.tmp.flac');sf.write(g,np.clip(a,-1,1),SR);g.rename(y);top+=len(a)/SR
            print(f'{k}~{i} {len(a)/SR:.1f} sn · toplam {top/60:.1f} dk · {(time.time()-t0)/60:.0f} dk geçti',flush=True)
print('BİTTİ')
