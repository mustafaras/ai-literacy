"""README görsellerindeki rakam şeridini ve ayraçları yazar (yazılar eğriye çevrilir). pip install fonttools · python yayin/readme.py"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
K=Path(__file__).resolve().parent.parent;G=K/'yayin/gorsel'
F={n:TTFont(K/f'src/fonts/InstrumentSerif-{n}.ttf') for n in ('Regular','Italic')}
def yazi(s,x,y,b,renk,tur='Regular',orta=True):
    f=F[tur];c=f.getBestCmap();gs=f.getGlyphSet();o=b/f['head'].unitsPerEm;d=[];w=0
    for h in s:
        g=c[ord(h)];p=SVGPathPen(gs);gs[g].draw(p);d.append(f'<path transform="translate({w})" d="{p.getCommands()}"/>');w+=gs[g].width
    x0=x-w*o/2 if orta else x
    return f'<g fill="{renk}" transform="translate({x0:.1f} {y}) scale({o:.5f} {-o:.5f})">{"".join(d)}</g>'
S={'tr':[('200','etkileşimli sahne'),('5.338','gerçek model ayarı'),('118 dk','sesli anlatım'),('3','dil'),('0','kurulum')],
   'en':[('200','interactive scenes'),('5,338','real model parameters'),('118 min','narration (Turkish)'),('3','languages'),('0','things to install')],
   'de':[('200','interaktive Szenen'),('5.338','echte Modellparameter'),('118 min','Erzählung (Türkisch)'),('3','Sprachen'),('0','Installationen')]}
for d,L in S.items():
    g=''.join(yazi(a,120+i*240,92,68,'#e0885a' if i%2==0 else '#7fb8c9')+yazi(b,120+i*240,132,23,'#b9b5aa','Italic')+(f'<path d="M{i*240} 44v90" stroke="#33353c"/>' if i else '') for i,(a,b) in enumerate(L))
    (G/f'rakamlar-{d}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 176" role="img" aria-label="{" · ".join(a+" "+b for a,b in L)}"><rect width="1200" height="176" rx="10" fill="#0b0c10"/><path d="M16 30V16h14M1170 16h14v14M16 146v14h14M1170 160h14v-14" fill="none" stroke="#565862"/>{g}</svg>\n',encoding='utf8')
kup=lambda x,y,a,ust,sol,sag:f'<path fill="{ust}" d="M{x} {y-a}l{a} {a/2}l{-a} {a/2}l{-a} {-a/2}z"/><path fill="{sol}" d="M{x-a} {y-a/2}l{a} {a/2}v{a}l{-a} {-a/2}z"/><path fill="{sag}" d="M{x+a} {y-a/2}l{-a} {a/2}v{a}l{a} {-a/2}z"/>'
(G/'ayrac.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 48" aria-hidden="true"><path d="M0 26h556M644 26h556" stroke="#8a8780" stroke-opacity=".45"/>'+kup(576,28,8,'#a8a49b','#77746d','#8f8b82')+kup(600,28,13,'#f0b394','#b8593a','#d97a50')+kup(624,28,8,'#a9d3df','#4f8797','#6fa9ba')+'</svg>\n',encoding='utf8')
