import sys;from PIL import Image
w,cols,out,*n=sys.argv[1:];im=[Image.open(f'kayit/{w}-{x}.jpg') for x in n];c=int(cols);W=2000//c;H=round(im[0].height*W/im[0].width);r=-(-len(im)//c);s=Image.new('RGB',(W*c,H*r));[s.paste(i.resize((W,H)),(k%c*W,k//c*H)) for k,i in enumerate(im)];s.save('kayit/'+out)
