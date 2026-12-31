"""Instrument Serif'in 'l' ile karışan 1 rakamı için: KaTeX_Main'in (SIL OFL) 1'i, dar serif oranına getirilir."""
from fontTools.ttLib import TTFont;from fontTools import subset;from fontTools.pens.ttGlyphPen import TTGlyphPen;from fontTools.pens.transformPen import TransformPen
for a in ('Regular','Italic'):
    f=TTFont(f'node_modules/katex/dist/fonts/KaTeX_Main-{a}.ttf');s=subset.Subsetter();s.populate(unicodes=[0x31]);s.subset(f)
    r=TTFont(f'src/fonts/InstrumentSerif-{a}.ttf');h=r['glyf'][r.getBestCmap()[0x30]].yMax/r['head'].unitsPerEm;g=f.getBestCmap()[0x31];G=f['glyf'][g];sy=h*f['head'].unitsPerEm/G.yMax;sx=.74
    p=TTGlyphPen(None);f.getGlyphSet()[g].draw(TransformPen(p,(sx,0,0,sy,0,0)));f['glyf'][g]=p.glyph();w,l=f['hmtx'][g];f['hmtx'][g]=(round(w*sx*1.04),round(l*sx))
    for n in f['name'].names:
        if n.nameID in(1,3,4,6,16):n.string='GenesisBir'+a
    f.save(f'src/fonts/GenesisBir-{a}.ttf');print(a,round(sy,2))
