/** Güncel paket fiyatları: tek kaynak. Sahne, hesap, kılavuz ve testler buradan okur. Dolar, vergi hariç, kişi başına ay.
 *  31.12.2026'da okunan resmî sayfalar: claude.com/pricing · learn.chatgpt.com/docs/pricing · github.com/features/copilot/plans, docs.github.com, gemini.google/subscriptions ve antigravity.google/pricing.
 *  Güncellemek için: sayıyı ve TARIH'i değiştirin, anlati/kurulum.txt metnini düzeltin, sonra npm test. */
export const TARIH='31.12.2026';
/** ad, aylık, haftalık kullanım katı (Pro = 1) */
export const CLAUDE:[string,number,number][]=[['Free',0,0],['Pro',20,1],['Max',100,5],['Ultra',200,10]];
/** Pro yıllık ödemede: ayı ve peşin toplam */export const CLAUDE_YIL=[17,200];
export const CHATGPT:[string,number][]=[['Free',0],['Go',8],['Plus',20],['Pro',100]];/** Pro basamakları */export const GPT_PRO=[100,200,500];
export const GOOGLE:[string,number][]=[['Free',0],['AI Plus',4.99],['AI Pro',19.99],['AI Ultra',99.99]];/** Ultra’nın üst basamağı */export const GOOGLE_ULTRA=199.99;
/** Gemini Team Standard: aylık, yıllık ödemede ay başına */export const GEMINI_EKIP=[25,20];
export const COPILOT:[string,number][]=[['Free',0],['Pro',10],['Pro+',39],['Max',100]];
/** ekip koltuğu: ad, aylık ödeme, yıllık ödemede ay başına (yoksa null) */
export const EKIP:[string,number,number|null][]=[['Claude Team',25,20],['ChatGPT Business',25,20],['Copilot Business',19,null]];
export const KISI=10;
/** Gerçekten kullandığınız her “Pro’luk” kullanımın bedeli: ödenen / min(paketin katı, gereken) */
export const birim=(f:number,k:number,g:number)=>f/Math.min(k,g);
/** Yıllık sözle on kişilik ekibin yılda ödediği fark */
export const YILFARK=12*KISI*(EKIP[0][1]-EKIP[0][2]!);
