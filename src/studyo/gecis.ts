/** Geçiş aileleri. Her çift, iki nesnenin ortak bir yüzünden, kenarından ya da açıklığından bağlanır. */
export type Aile=/** konu değişir: görüntü netliğini yitirip yenisine açılır */'sade'|/** taş sahnesi yerinde, dalga dalga kurulur */'kur'|'acilma'|'mercek'|'dalis'|'isik'|/** taş sahnesinden stüdyoya ve stüdyodan taş sahnesine */'giris'|'cikis'|/** taş nesne ile cam nesne arasında */'akis'|/** taş sahnesinden taş sahnesine */'tas'|/** araç ekranından araç ekranına: levha döner ya da rayda kayar */'donus'|'ray';
export type Gecis={aile:Aile;/** saniye */sn:number;/** yeni parça ← eski parça */es?:Record<string,string>};
export const GECIS:Record<string,Gecis>={
 /* kesitten açılma: z'yi taşıyan cam, belgenin camına açılır; içindeki ışık gizli satır olur */
 'yapay-noron>enjeksiyon:a':{aile:'acilma',sn:2.0,es:{belge:'kap',s4:'y',s3:'ya',s5:'cz',s2:'yu'}},
 'yapay-noron>enjeksiyon:b':{aile:'acilma',sn:2.0,es:{emir:'m1',s3:'l0',s2:'l1',s5:'l2',s6:'l3',s1:'l4',s0:'m0'}},
 /* kırılmayla geçiş: yetki levhası gözün önünden geçer, arkasında kilidin sahnesi kalır */
 'enjeksiyon>izin:a':{aile:'mercek',sn:2.1},'enjeksiyon>izin:b':{aile:'mercek',sn:2.1},
 /* ölçek dalışı: onayla açılan açıklığın içine girilir */
 'izin>yapay-noron:a':{aile:'dalis',sn:2.2},'izin>yapay-noron:b':{aile:'dalis',sn:2.2}};
 /* seçilen karışım: 7 oyuk, 80 kırılma, 144 iris */
GECIS['yapay-noron>enjeksiyon:c']={aile:'akis',sn:2.4};GECIS['enjeksiyon>izin:c']={aile:'mercek',sn:2.1};GECIS['izin>yapay-noron:c']={aile:'dalis',sn:2.2};
/* taş nesneden taş nesneye: yüzdeki taşlar akar */for(const k of ['yapay-noron>xor','enjeksiyon>ses-klonu','gorev-rontgeni>uc-dugme','kademe>ayristirma','rota>kuyruk','ses-klonu>mahremiyet','dort-kavram>arac-cagrisi','birimler>istem','aykiri>temizlik'])for(const t of ['a','b','c'])GECIS[`${k}:${t}`]={aile:'akis',sn:2.3};
/** eşi yazılmamış geçiş: ışıkla silme */
export const gecisAl=(a:string,b:string,tas:string):Gecis=>GECIS[`${a}>${b}:${tas}`]??{aile:'isik',sn:1.4};
/** soru göründükten sonra nesnenin harekete başlaması (sn) */export const BEKLE=.35;/** nesne yerleştikten sonra formülün gelişi (sn) */export const FORMUL=.75;
