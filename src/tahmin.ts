/** Dinleyiciye sorular: bölüm başına bir. k. adımdan sonra sahne durur, salon tahmin eder; cevabı sonraki adım gösterir. */
export type Tahmin={id:string;/** bu adımdan sonra sorulur (1’den başlar) */k:number;soru:string;sec:[string,string,string];/** doğru seçeneğin sırası */d:number};
export const TAHMIN:Tahmin[]=[
 {id:'xor',k:1,soru:'Tek bir çizgi, dört köşenin en çok kaçını doğru ayırabilir?',sec:['iki','üç','dördünü de'],d:1},
 {id:'yanlis-alarm',k:2,soru:'117 alarm çaldı. Sizce kaçı gerçek?',sec:['105','62','18'],d:2},
 {id:'dikkat',k:2,soru:'“çok” sözcüğü en çok hangisine bakacak?',sec:['başla','bugün','hava'],d:1},
 {id:'kimlik',k:1,soru:'Doğum yılını da öğrendik. Geriye kaç kişi kalır?',sec:['130','40','4'],d:2},
 {id:'maliyet',k:1,soru:'En pahalı model, en ucuzunun kaç katı?',sec:['5 kat','20 kat','80 kat'],d:2},
 {id:'tek-abonelik',k:1,soru:'Masaüstü, VS Code ve komut satırı için kaç abonelik gerekir?',sec:['üç','iki','bir'],d:2},
 {id:'fark-oku',k:1,soru:'İki değişiklikten hangisini reddetmeli?',sec:['birinciyi','ikinciyi','ikisini de'],d:1},
 {id:'kazanc',k:1,soru:'Kontrol ve düzeltme de sayılınca gerçek kazanç kaç dakika?',sec:['50','30','10'],d:1},
 {id:'dijital-ikiz',k:1,soru:'Yeni gişe açmadan, yalnız tek sıraya geçilirse bekleme 32 dakikadan kaça iner?',sec:['28','20','10'],d:2}];
/** Doruk anlar: anlatıcı susar, müzik yükselir, kamera ağır ağır yaklaşır. [adım, animasyonun neresinde başlar, süre (sn)] */
/** dördüncü sayı: büyük an. Nesne ortaya gelir ve bu kadar büyür; her bölümde bir sahne. Beşinci: nesnenin yukarı payı */export const DORUK:Record<string,[number,number,number,number?,number?]>={kapak:[1,.55,7],dikkat:[4,.36,6],kapanis:[1,.42,7],
 nobel:[3,.72,5.5,1.12,.045],'yanlis-alarm':[3,.32,6,1.32,.075],'kara-kutu':[2,.12,6.5,1.1,.0],enjeksiyon:[3,.5,5.5,1.35,.03],motor:[4,.45,5.5,1.25,.03],'fiyat-merdiveni':[3,.5,5.5,1.02,.02],'dort-kavram':[4,.55,5.5,1.0,.03],butce:[3,.5,5.5,1.16,.075],'algoritma-kesfi':[3,.66,5.5,1.12,.03]};
/** Anlam taşıyan sesler: [adım, animasyonun neresinde, tür]. Yalnız gerçekten bir sonuç, hata, tehlike ya da karar görünen anda. */
export const ISARET:Record<string,[number,number,'dogru'|'yanlis'|'uyari'|'karar']>={ofis:[4,.9,'dogru'],mutabakat:[2,.8,'dogru'],nobel:[3,.92,'dogru'],xor:[3,.8,'dogru'],halusinasyon:[3,.35,'yanlis'],guven:[3,.6,'yanlis'],ezber:[4,.7,'yanlis'],eksen:[3,.9,'yanlis'],enjeksiyon:[2,.55,'uyari'],'ses-klonu':[1,.45,'uyari'],kimlik:[3,.65,'uyari'],'hangi-komut':[3,.4,'uyari'],izin:[3,.5,'karar'],akis:[3,.6,'karar'],'onay-karari':[3,.6,'karar'],kapanis:[3,.7,'karar'],'once-sinav':[3,.72,'dogru'],'kirmizi-takim':[1,.62,'uyari'],'uzaktan-onay':[2,.40,'karar'],'kanit-makinesi':[3,.84,'dogru']};
