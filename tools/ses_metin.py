"""Anlatıcı metnini okur ve parçalar. İki ses de (tools/ses_uret.py) ve hizalama (tools/ses_hizala.py) bunu kullanır.
metin: anlati/*.txt · {.6} = o sözcükte animasyon %60 · |2.6| = doruk sessizliği (sn)"""
import re
from pathlib import Path
KOK=Path(__file__).resolve().parent.parent
DOSYA=['1-temeller','2-ogrenme','3-dil-modeli','4-riskler','5-model-secmek','kurulum','6-araclar','7-belediye','8-ileri']
AYIR=re.compile(r'\|([\d.]+)\||\{([\d.]+)\}')
# Okunuş sözlüğü: metin doğru Türkçe yazılır, kadın sesine giderken uzun ünlü çift harfle verilir (o model "â" ve "î" harflerini siler).
OKUNUS=[(r'\bkira\b','kiraa'),(r'\bhâlâ\b','haalaa'),(r'\bhâl','haal'),(r'\bresmî\b','resmii'),(r'\bmahallî\b','mahallii')]
def oku(ad):
    s,K=None,{}
    for r in (KOK/'anlati'/f'{ad}.txt').read_text(encoding='utf-8').splitlines():
        r=r.strip()
        if not r or r[0]=='#':continue
        if r[0]=='@':s=r[1:].strip();continue
        a,m=r.split(':',1);K[s if a=='k' else f'{s}.{a.strip()}']=m.strip()
    return K
def parcala(m):
    """[(metin, sonraki sessizlik, [(önündeki sözcük sayısı, ilerleme)])]"""
    P,met,isa,son=[],'',[],0
    for q in AYIR.finditer(m):
        met+=m[son:q.start()];son=q.end()
        if q[1]:P.append((met.strip(),float(q[1]),isa));met,isa='',[]
        else:isa.append((len(met.split()),float(q[2])))
    P.append(((met+m[son:]).strip(),0,isa));return P
def okunus(t):
    for a,b in OKUNUS:t=re.sub(a,b,t,flags=re.I)
    return t[0].upper()+t[1:]
