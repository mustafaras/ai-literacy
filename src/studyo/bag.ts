import {SIRA} from '../sira.ts';
/** Konusu bir sonrakine bağlanan sahneler: yalnız bunlarda nesne dönüşür. Ötekilerde konu değişir, görüntü sade biçimde tazelenir.
 *  Ölçüt: sonraki sahne öncekinin nesnesini, sonucunu ya da işlemini sürdürüyor mu? Liste ders sırasıyladır; her ad kendinden sonraki sahneye bağlanır. */
const BAG=new Set(('kural noron yapay-noron xor aktivasyon piksel tek-adim kayip adim-boyu momentum geri-yayilim olcek veri-bolme ezber yanlilik-varyans anscombe orneklem bayes yanlis-alarm entropi uyarlama '
+'token zipf gomme konum matris dikkat cok-baslik blok kara-kutu skor softmax-yuzey secim uretim temsil cokkip dif-ileri '
+'halusinasyon kalibrasyon eksen simpson enjeksiyon ses-klonu mahremiyet kimlik paralel gorev-rontgeni maliyet kademe endeks surum acik-agirlik '
+'claude-kur vscode-kur claude-cli claude-fiyat chatgpt-fiyat oteki-fiyat fiyat-merdiveni ekip-bedeli '
+'dort-kapi masaustu yerel-oturum klasor ide plan-kipi satir-goster miras-makro fark-oku izin-kipleri cli-ilk alti-komut hangi-komut izin tek-komut beceri dort-kavram arac-cagrisi dongu ariza kanit tarif-masaustu tarif-ide '
+'istem ofis mutabakat aykiri pdf yonetmelik-farki sade-dil butce rota kazanc onay-karari akis once-sinav gece-mesaisi algoritma-kesfi').split(' '));
/** a sahnesinden b sahnesine geçiş dönüşüm mü? Ders yolunda sahne atlandıysa bağ da kopar */
export const bagli=(a:string,b:string)=>BAG.has(a)&&SIRA[SIRA.indexOf(a)+1]===b;
export const BAGLI_SAYISI=BAG.size;export const bilinmeyen=[...BAG].filter(a=>!SIRA.includes(a));
