"""Ham sesi derse hazırlar: sözcük zamanlarını sesten çıkarır (animasyon söze bağlı kalsın), düzeyi eşitler, mp3 yazar.
Kullanım: python tools/ses_hizala.py <erkek|kadin> <ham klasörü> [bölüm ...]      Kurulum: voxcpm ortamı + transformers, soundfile, librosa; ffmpeg
Yalnız değişen parçalar üretildiyse ötekiler eski dosyadan olduğu gibi alınır; bütün ders yeniden seslendirilmez.
Hizalama: Türkçe CTC ses tanıma modeli (HIZA, wav2vec2). Harf puanı düşük parçalar listelenir; onları TOHUM=2 ile yeniden üretip dinleyin.
Çıktı: src/ses/<ses>/<bölüm>.json {parça:{t süre, n [[an, ilerleme]], y [başlangıç, uzunluk]}} ve <bölüm>.mp3"""
import json,os,re,subprocess,sys,tempfile
from pathlib import Path
import numpy as np,soundfile as sf,torch,librosa,torchaudio.functional as AF
from transformers import Wav2Vec2ForCTC,Wav2Vec2Processor
sys.path.insert(0,str(Path(__file__).parent));from ses_metin import KOK,DOSYA,oku,parcala
torch.set_num_threads(int(os.environ.get('CEKIRDEK','4')));SR=48000
ses,ham,*bol=sys.argv[1:];ham=Path(ham)/ses;C=KOK/'src/ses'/ses;C.mkdir(parents=True,exist_ok=True)
AD=os.environ.get('HIZA','mpoyraz/wav2vec2-xls-r-300m-cv7-turkish');P=Wav2Vec2Processor.from_pretrained(AD);M=Wav2Vec2ForCTC.from_pretrained(AD).eval();V=P.tokenizer.get_vocab();BOS=P.tokenizer.pad_token_id;ARA=V.get('|',V.get(' '))
def harf(w):
    w=w.replace('İ','i').replace('I','ı').lower();return [V[c] for c in w if c in V and V[c]!=ARA] or [V[c] for c in w.translate(str.maketrans('âîû','aiu')) if c in V]
def hizala(a,met):
    """her sözcüğün başladığı an (sn) ve ortalama harf puanı"""
    x=librosa.resample(a,orig_sr=SR,target_sr=16000)
    with torch.no_grad():L=torch.log_softmax(M(P(x,sampling_rate=16000,return_tensors='pt').input_values).logits,-1)
    W=[harf(w) for w in met.split()];T=[];S=[]
    for h in W:
        if T and ARA is not None:T.append(ARA)
        S.append((len(T),len(T)+len(h)));T+=h
    y,p=AF.forced_align(L,torch.tensor([T],dtype=torch.int32),blank=BOS);o=AF.merge_tokens(y[0],p[0].exp(),blank=BOS);k=len(x)/16000/L.shape[1]
    return [o[i].start*k if j>i else None for i,j in S],float(np.mean([q.score for q in o]))
def kirp(a):
    """baştaki ve sondaki sessizliği kısaltır; uçlara kısa yumuşatma"""
    g=np.flatnonzero(np.abs(a)>.012);i,j=(max(0,g[0]-int(.04*SR)),min(len(a),g[-1]+int(.16*SR))) if len(g) else (0,len(a));a=a[i:j].copy();n=int(.008*SR);a[:n]*=np.linspace(0,1,n);a[-n*3:]*=np.linspace(1,0,n*3);return a
def mp3(a):
    with tempfile.NamedTemporaryFile(suffix='.mp3') as f:
        # insan sesine ayarlı hafif temizlik: 70 Hz altı kesilir, tiz tıslama yumuşar, tepe sınırlanır
        subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','highpass=f=70,deesser=i=0.25,acompressor=threshold=-20dB:ratio=2:attack=12:release=180,alimiter=limit=0.89:level=false','-ar','48000','-c:a','libmp3lame','-b:a','64k','-write_xing','0','-id3v2_version','0',f.name],input=a.astype(np.float32).tobytes(),check=True);return Path(f.name).read_bytes()
zayif=[]
for d in bol or DOSYA:
    D,B,top={},bytearray(),0;J=C/f'{d}.json';E=json.loads(J.read_text()) if J.exists() else {};EB=(C/f'{d}.mp3').read_bytes() if E else b''
    for k,m in oku(d).items():
        if not (ham/f'{k}~0.flac').exists() and k in E:  # ham sesi yoksa eski kayıt bayt bayt korunur
            q=E[k];b=EB[q['y'][0]:q['y'][0]+q['y'][1]];D[k]={**q,'y':[len(B),len(b)]};B+=b;top+=q['t'];continue
        par,nok,t=[],[],0.
        for i,(met,sus,isa) in enumerate(parcala(m)):
            a=kirp(sf.read(ham/f'{k}~{i}.flac',dtype='float32')[0])
            z,p=hizala(a,met)
            if p<.55:zayif.append((round(p,2),k,met[:60]))
            for n,q in isa:
                while n<len(z) and z[n] is None:n+=1
                nok.append([round(t+(z[n] if n<len(z) else len(a)/SR),2),q])
            par+=[a,np.zeros(int(sus*SR),np.float32)];t+=len(a)/SR+int(sus*SR)/SR
        a=np.concatenate(par);g=np.abs(a)>.01;a=np.clip(a*(.085/max(1e-4,float(np.sqrt(np.mean(a[g]**2))))),-1.5,1.5)
        b=mp3(a);D[k]={'t':round(t,2),'n':nok,'y':[len(B),len(b)]};B+=b;top+=t
    (C/f'{d}.json').write_text(json.dumps(D,separators=(',',':'))+'\n');(C/f'{d}.mp3').write_bytes(B);print(d,len(D),'parça',round(top/60,1),'dk',round(len(B)/1e6,1),'MB',flush=True)
for z in sorted(zayif):print('ZAYIF',*z)
