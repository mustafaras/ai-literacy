# kareleri tek föyde toplar: python3 tools/foy.py klasör tema çıktı-öneki
import sys,glob
from PIL import Image,ImageDraw
D,tema,out=sys.argv[1:4];nx,ny,w,h=7,7,274,154
L=sorted(glob.glob(f'{D}/{tema}-*.jpg'))
for i in range(0,len(L),nx*ny):
    o=Image.new('RGB',(nx*w,ny*h));d=ImageDraw.Draw(o)
    for k,f in enumerate(L[i:i+nx*ny]):
        o.paste(Image.open(f).resize((w,h),3),(k%nx*w,k//nx*h));d.rectangle((k%nx*w,k//nx*h,k%nx*w+34,k//nx*h+13),fill='red');d.text((k%nx*w+4,k//nx*h+1),f[-7:-4],fill='white')
    o.save(f'{out}-{tema}-{i//(nx*ny)+1:02d}.jpg',quality=88)
