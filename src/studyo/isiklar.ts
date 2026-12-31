import type {V3} from './studyo.ts';import type {RGB} from '../theme.ts';
/** Üç stüdyo. Kutular: 0 ana ışık (sol üst ön), 1 kenar ışığı (sağ arka), 2 tepe şeridi, 3 sol arka şerit, 4 ön dolgu. Değerler doğrusal ışıma. */
type Kutu={p:V3;b?:V3;w:number;h:number;c:RGB;i:number};type Isik={kutu:Kutu[];ufuk:RGB;tepe:RGB;zemin:RGB;gok:RGB;yansima:number;zpur:number;/** stüdyonun göz arkasında kalan yarısı ne kadar aydınlık */arka:number;/** ışık çizgisi zemini boyar mı */acik:number};
/* koyu stüdyoda beşinci kutu nesnenin arkasındaki geniş, sönük pano olur: cam ancak arkasından ışık alınca okunur */
const PANO=(i:number,c:RGB):Kutu=>({p:[2.2,2.7,-8.5],b:[0,1.3,2],w:6.2,h:2.1,c,i});const K=(a:number[],c:RGB[]):Kutu[]=>[{p:[-5.6,7.2,4.6],w:2.1,h:1.5,c:c[0],i:a[0]},{p:[6.4,4.2,-5.0],w:.55,h:2.8,c:c[1],i:a[1]},{p:[.6,8.2,-1.6],b:[.6,0,-.6],w:4.2,h:.42,c:c[2],i:a[2]},{p:[-6.6,3.0,-4.6],w:.32,h:2.4,c:c[1],i:a[3]},{p:[4.5,5.2,10.5],w:3.6,h:2.6,c:c[2],i:a[4]}];
const SICAK:RGB=[1,.93,.83],SOGUK:RGB=[.80,.90,1],BEYAZ:RGB=[1,.98,.95];
export const ISIKLAR:Record<'Açık'|'Koyu'|'Zümrüt',Isik>={
 'Açık':{kutu:K([11.5,8,5,5,.55],[SICAK,BEYAZ,BEYAZ]),ufuk:[.690,.655,.585],tepe:[.585,.560,.505],zemin:[.815,.775,.700],gok:[1.32,1.29,1.22],yansima:.55,zpur:.16,arka:.20,acik:1},
 'Koyu':{kutu:[...K([17,17,7.5,9,0],[SICAK,SOGUK,BEYAZ]).slice(0,4),PANO(.42,SOGUK)],ufuk:[.0058,.0068,.0090],tepe:[.0018,.0022,.0032],zemin:[.0215,.0235,.0285],gok:[.075,.088,.115],yansima:1.35,zpur:.05,arka:.45,acik:0},
 'Zümrüt':{kutu:[...K([15,16,7,8.5,0],[[1,.90,.70],[.86,1,.92],[1,.95,.82]]).slice(0,4),PANO(.30,[.80,1,.90])],ufuk:[.0042,.0150,.0112],tepe:[.0015,.0060,.0044],zemin:[.0110,.0350,.0260],gok:[.075,.125,.10],yansima:1.45,zpur:.06,arka:.45,acik:0}};
