import sys;sys.argv=[sys.argv[0],'d']+sys.argv[1:]
src=open('harita/cek.py').read();src=src[:src.index('al(*{')];exec(src)
K={'parca':('buildings','building_part',['id','geometry','height','min_height','num_floors','names','building_id','roof_shape','bbox']),'yol':('transportation','segment',['id','geometry','class','subtype','names','bbox']),'alan':('base','land_use',['id','geometry','class','subtype','names','bbox']),'arz':('base','land',['id','geometry','class','subtype','bbox']),'yapi':('base','infrastructure',['id','geometry','class','subtype','names','bbox']),'su':('base','water',['id','geometry','class','subtype','bbox'])}
al(*K[sys.argv[2]])
