# Kaynak ve hesap manifesti

`src/content.ts` ve `src/icerik/` içeriğinden üretilmiştir (`node tools/belge.mjs`).

## 1. Yeni başlayanlar için | Yapay Zekâ Okuryazarlığı
- Öğrenme hedefi: Yapay zekânın gizemli bir varlık değil, incelenebilir sayılardan kurulu bir araç olduğunu sezdirmek.
- Ana kavram: Bir modelin tamamı sayılardan oluşur.
- Görsel mekanizma: 5.338 taş, küçük bir dil modelinin 5.338 parametresidir. Her biri Barselona’daki gerçek bir binanın yerine oturur; yükseklik |ağırlık|.
- Bilimsel sınır: Modelin 5.338 binasının yeri ve tabanı gerçektir, yükseklikleri modelin sayılarıdır. Çevredeki binaların yüksekliği çoğunlukla kestirimdir. Dikey ölçü yaklaşık iki kat abartılmıştır.
- Çıkarım: Ders boyunca bu taşları izleyeceğiz: nöron olacak, tartılacak, öğrenecek ve sonunda konuşacaklar.
- Kaynak: Genesis Tiny Decoder ağırlıkları (326 kurgu cümleyle eğitildi). Binalar: Overture Maps, OpenStreetMap katkıcıları ve Microsoft (ODbL). Yükselti: Terrain Tiles. · [OpenStreetMap](https://www.openstreetmap.org/copyright) · [Overture Maps](https://overturemaps.org)

## 2. Seksen yılın dokuz durağı
- Öğrenme hedefi: Bugünkü araçların uzun bir birikimin sonucu olduğunu söyleyebilmek.
- Ana kavram: Yapay zekâ tarihinin dönüm noktaları.
- Görsel mekanizma: Yüzeyin yüksekliği, o yıla kadar biriken durak sayısıdır; uzaklıklar gerçek yıl farkıdır.
- Günlük örnek: Bir ağacın gövdesi yavaş kalınlaşır; meyveyi bir sabah görürsünüz.
- Benzetmenin sınırı: Ağaç büyümeyi hiç bırakmaz. Bu alanda ise ilginin ve paranın kesildiği uzun yıllar oldu.
- Bilimsel sınır: Dokuz durak bir seçimdir; başka tarihçiler başka duraklar seçer.
- Çıkarım: Bir gecede çıkmadı; bir gecede de bitmeyecek.
- Kaynak: [Turing, 1950](https://doi.org/10.1093/mind/LIX.236.433) · [Vaswani vd., 2017](https://arxiv.org/abs/1706.03762)

## 3. İç içe dört ad
- Öğrenme hedefi: Yapay zekâ, makine öğrenmesi, derin öğrenme ve dil modeli adlarını doğru kullanabilmek.
- Ana kavram: Kavramların kapsama ilişkisi.
- Görsel mekanizma: Dört saydam küre iç içedir. Her yeni küre, öncekinin içindeki daha dar alandır.
- Günlük örnek: Taşıt, otomobil, elektrikli otomobil, sizin arabanız: her ad bir öncekinin içindedir.
- Benzetmenin sınırı: Arabanızı görünce türünü anlarsınız. Bir üründe hangi yöntemin çalıştığını ise üreticisi söylemedikçe bilemezsiniz.
- Bilimsel sınır: Sınırlar öğretim için keskin çizildi. Gerçek ürünler kural ve öğrenmeyi birlikte kullanır.
- Çıkarım: Her dil modeli yapay zekâdır; her yapay zekâ dil modeli değildir.
- Kaynak: [Goodfellow vd., 1. bölüm](https://www.deeplearningbook.org/contents/intro.html)

## 4. Kural mı, öğrenme mi?
- Öğrenme hedefi: Kural tabanlı program ile veriden öğrenen sistemi ayırt edebilmek.
- Ana kavram: Kuralı insan yazar ya da bilgisayar örneklerden çıkarır.
- Görsel mekanizma: Taşlar önce kesin bir kuralla sıralanır; sonra gerçek bir sınıflandırıcı iki grubu ayıran çizgiyi adım adım bulur.
- Günlük örnek: Alfabetik sıralama kuraldır. Bir komşunun ayak sesini tanımak ise öğrenmedir; kimse size kuralını yazmadı.
- Benzetmenin sınırı: Siz birkaç kez duyunca tanırsınız. Bilgisayar çok daha fazla örnek ister ve tanıdığı şeyin ne olduğunu bilmez.
- Bilimsel sınır: İki grup sentetik noktalardır; sınır lojistik sınıflandırıcıyla gerçekten hesaplanmıştır. Tarihe göre sıralama gibi kesin işlerde öğrenen sisteme gerek yoktur.
- Çıkarım: Kural yazılabiliyorsa kural yazın. Yazılamıyorsa örnekle öğretin, sonra sınayın.
- Kaynak: Hesap: src/deney.ts. · [Samuel, 1959](https://doi.org/10.1147/rd.33.0210)

## 5. Anlamadan konuşan ilk program
- Öğrenme hedefi: Akıcı bir cevabın anlamayı kanıtlamadığını tarihî bir örnekle açıklayabilmek.
- Ana kavram: Kalıp eşleştirme.
- Görsel mekanizma: Cümle bir kalıptan geçer: sözcükler yer değiştirir, soru olarak geri döner. İçeride anlam yoktur, yalnız şablon vardır.
- Günlük örnek: Papağan “günaydın” deyince gülümsersiniz; saati sormazsınız.
- Benzetmenin sınırı: Papağan birkaç söz bilir. Bugünkü modeller milyarlarca cümleden öğrenir; yanılgı bu yüzden çok daha kolaydır.
- Bilimsel sınır: Türkçe örnek bu ders için yazıldı; özgün program İngilizceydi. Bugünkü dil modelleri kalıp listesiyle çalışmaz.
- Çıkarım: Anlaşıldığını hissetmek, anlaşıldığının kanıtı değildir.
- Kaynak: [Weizenbaum, 1966](https://doi.org/10.1145/365153.365168)

## 6. Nöron ne zaman “evet” der?
- Öğrenme hedefi: Hücrenin çok sayıda girdiyi biriktirip bir eşikte tek karar ürettiğini açıklayabilmek.
- Ana kavram: Biriktirme, sızma ve eşik.
- Görsel mekanizma: Gerçek insan nöronu üzerinde girdiler gövdeye akar; eşik aşılınca sinyal aksondan çıkar.
- Formül: `\tau\,\frac{dV}{dt}=-(V-V_0)+R\,I(t)` · semboller: `V` hücrenin gerilimi (mV); `t` zaman (ms); `V_0` dinlenme gerilimi, −70 mV; `\tau` sızma süresi, 12 ms; `R` zar direnci; `I(t)` gelen akım; burada her sinyal V’yi 7 mV artırır
- Günlük örnek: Dibi delik bir kova düşünün. Su seyrek damlarsa kova boşalır. Peş peşe dökülürse taşar.
- Benzetmenin sınırı: Kova bir kez taşar ve biter. Hücre ise sıfırlanır, yeniden dinler; binlerce bağlantısı da birbirine eşit değildir.
- Bilimsel sınır: Biçim ölçümdür; sinyaller ve gerilim basitleştirilmiş bir modelle hesaplanmıştır, canlı kayıt değildir. Dal kalınlığı görünürlük için büyütülmüştür.
- Çıkarım: Nöron tek tek seslere değil, biriken toplama cevap verir.
- Kaynak: Hücre: Allen Institute, insan L3 nöronu 508378649. Yüzey: FreeSurfer fsaverage5. İkisi ayrı kaynaktandır. · [Allen Institute](https://github.com/AllenInstitute/Human_all_active_models_EAP) · [fsaverage5](https://nilearn.github.io/stable/modules/description/fsaverage5.html) · [Hücre modeli](https://neuronaldynamics.epfl.ch/online/index.html)

## 7. Yapay nöron
- Öğrenme hedefi: Ağırlıklı toplamı elle hesaplayıp aktivasyonun ne yaptığını söyleyebilmek.
- Ana kavram: Ağırlıklı toplam, kaydırma ve aktivasyon.
- Görsel mekanizma: Her parçanın hacmi bir katkıdır. Eşit artı ile eksi birbirini götürür; kalan hacim z’dir.
- Formül: `\begin{gathered}y=\sigma\Big(\sum_{i=1}^{3} w_i x_i+b\Big)\\[2pt] \sigma(z)=\frac{1}{1+e^{-z}}\end{gathered}` · semboller: `x_i` i. girdi (0–1); `w_i` o girdinin ağırlığı; `b` kaydırma: hiç bilgi yokken eğilim; `i` girdinin sırası: 1, 2, 3; `z` ağırlıklı toplam: parantezin içi; `\sigma` aktivasyon: z’yi 0–1 arasına taşır; `y` çıktı; `e` sabit sayı, yaklaşık 2,718
- Günlük örnek: Evden çıkarken gökyüzüne bakar, tahmini hatırlar, arabayla gideceğinizi düşünürsünüz. Hepsini aynı ciddiyetle tartmazsınız.
- Benzetmenin sınırı: Siz tecrübeyle tartarsınız. Yapay nöronun ağırlıkları ise öğrenmeyle bulunmuş sayılardır; ne yağmuru bilir ne şemsiyeyi.
- Bilimsel sınır: Ağırlıklar öğretim için seçilmiş kurgudur. y bir olasılık garantisi değil, nöronun çıktısıdır. Canlı hücreden alınan ilham, birikip eşiğe varma fikriyle sınırlıdır.
- Çıkarım: Yapay nöron bir hücre kopyası değil, üç satırlık bir hesaptır.
- Kaynak: Hesap: src/calc.ts, elle doğrulanabilir. · [McCulloch ve Pitts, 1943](https://doi.org/10.1007/BF02478259)

## 8. Tek çizgi yetmez
- Öğrenme hedefi: Tek bir nöronun çözemediği işi iki katmanın neden çözdüğünü gösterebilmek.
- Ana kavram: Doğrusal ayrılamazlık.
- Görsel mekanizma: Dört köşede dört sütun. Düz bir cam hepsini doğru yana koyamaz; ortasından katlanınca koyar.
- Formül: `\begin{aligned}y={}&\max(0,\,x_1+x_2)\\&-2\max(0,\,x_1+x_2-1)\end{aligned}` · semboller: `x_1` birinci anahtar: 0 ya da 1; `x_2` ikinci anahtar; `\max(0,\cdot)` ara nöron: eksiyse sıfır; `y` lamba: 1 yanar
- Günlük örnek: Merdivenin altındaki ve üstündeki anahtar aynı lambayı yönetir: ikisinden birini çevirmek durumu değiştirir.
- Benzetmenin sınırı: Elektrikçi devreyi bilerek kurar. Ağ aynı kıvrımı örneklerden kendisi bulmak zorundadır.
- Bilimsel sınır: Ağırlıklar elle seçildi; eğitimle bulunmadı. Dört nokta bir ilkeyi gösterir.
- Çıkarım: Derinlik süs değildir: katlanmayan yüzey bazı soruları hiç çözemez.
- Kaynak: src/yeni-hesap.ts. · [Rumelhart vd., 1986](https://doi.org/10.1038/323533a0)

## 9. Eğrisiz ağ, tek katmandır
- Öğrenme hedefi: Katmanların arasına eğri konmazsa derin ağın neden tek katmana indiğini gösterebilmek.
- Ana kavram: Etkinleştirme işlevi.
- Görsel mekanizma: Üç sırt, üç etkinleştirme eğrisidir; yükseklik eğrinin çıktısıdır.
- Formül: `W_2(W_1x)=(W_2W_1)\,x\quad\text{ama}\quad W_2\,\varphi(W_1x)\neq Wx` · semboller: `W_1,W_2` iki katmanın ağırlıkları; `x` girdi; `\varphi` etkinleştirme eğrisi; `W` tek bir katman
- Günlük örnek: Düz bir kâğıdı ne kadar uzatırsanız uzatın düz kalır. Kutu yapmak için katlamanız gerekir.
- Benzetmenin sınırı: Kâğıtta kat yerini siz seçersiniz. Ağ, nerede bükeceğini örneklerden öğrenir.
- Bilimsel sınır: GELU burada tanh yaklaşımıyla çizildi. Eğriler görünsün diye dikey ölçek ortaktır.
- Çıkarım: Derinliği işe yarar kılan, aradaki eğridir.
- Kaynak: src/ileri-hesap.ts. · [Hendrycks ve Gimpel, 2016](https://arxiv.org/abs/1606.08415)

## 10. Nöronlar ağ olunca
- Öğrenme hedefi: Katman, bağlantı ve ileri hesap kavramlarını bir ağ üzerinde gösterebilmek.
- Ana kavram: Her katman, bir öncekinin sonuçlarını yeniden tartar.
- Görsel mekanizma: 216 bağlantının her biri halkalar arasında gerilmiş ince bir iplik; renk işareti, kalınlık ağırlığı gösterir. Işık, hesabın sırasıdır.
- Formül: `a^{(\ell+1)}=\mathrm{ReLU}\big(W^{(\ell)}a^{(\ell)}+b^{(\ell)}\big)` · semboller: `a^{(\ell)}` ℓ. katmanın sayıları; `W^{(\ell)}` o katmandan sonrakine giden ağırlıklar; `b^{(\ell)}` kaydırma terimleri; `\ell` katman sırası; `\mathrm{ReLU}` eksi sonucu sıfırlar, artıyı bırakır
- Günlük örnek: Fısıltı oyunu gibi: herkes önündekilerin hepsini dinler, kendince toparlar, arkaya aktarır.
- Benzetmenin sınırı: Fısıltıda söz bozulur. Ağda ise aynı girdi her zaman aynı sayıya ulaşır.
- Bilimsel sınır: Ağırlıklar gösterim için sabit seçilmiştir, eğitilmemiştir; hesap gerçektir. Sinir hücreleri zamanlama, kimya ve geri bağlantılarla çok daha karmaşık çalışır.
- Çıkarım: Ağ, basit hesapların üst üste dizilmesidir. Güç, tek nöronda değil dizilimdedir.
- Kaynak: 8→12→8→3 ağın ileri hesabı. · [LeCun, Bengio, Hinton, 2015](https://doi.org/10.1038/nature14539)

## 11. Resim bir sayı tablosudur
- Öğrenme hedefi: Bir görüntünün bilgisayar için sayı tablosu olduğunu gösterebilmek.
- Ana kavram: Sayısal görüntü.
- Görsel mekanizma: Yükseklik, karedeki sayının büyüklüğüdür. Önce 256 basamak, sonra aradaki değerlerle düzgün bir yüzey.
- Günlük örnek: Kanaviçe işlemesi gibi: yakından yalnız renkli kareler, uzaktan bir çiçek.
- Benzetmenin sınırı: Siz uzaklaşınca çiçeği görürsünüz. Bilgisayar uzaklaşamaz; şekli karelerden hesaplamak zorundadır.
- Bilimsel sınır: Rakam bu ders için çizildi. Renkli fotoğrafta her kare için üç sayı bulunur.
- Çıkarım: Bilgisayar resim görmez; sayı okur.
- Kaynak: src/yeni-hesap.ts. · [LeCun vd., 1998](https://doi.org/10.1109/5.726791)

## 12. Kenar arayan küçük pencere
- Öğrenme hedefi: Bir süzgecin resimde nasıl kenar bulduğunu hesapla açıklayabilmek.
- Ana kavram: Evrişim süzgeci.
- Görsel mekanizma: Soldaki resim; ortada yatay, sağda dikey değişimin gerçek haritası. Bakır artı, mavi eksi değerdir.
- Formül: `C_{rc}=\sum_{i,j} K_{ij}\,A_{r+i,\,c+j}` · semboller: `A` resim: 16 × 16 sayı; `K` pencere: 3 × 3 sayı; `C` kenar haritası: 14 × 14; `r,c` pencerenin yeri; `i,j` pencere içindeki kare
- Günlük örnek: Karanlıkta duvarı elinizle yoklarsınız; parmağınız yalnız köşede durur.
- Benzetmenin sınırı: Elinizin aradığı şey bellidir. Ağda pencerenin neyi arayacağına eğitim karar verir.
- Bilimsel sınır: Buradaki pencere bilinen bir kenar süzgecidir (Sobel), öğrenilmedi.
- Çıkarım: Görmek, küçük farkları toplaya toplaya kurulur.
- Kaynak: src/yeni-hesap.ts. · [Krizhevsky vd., 2012](https://doi.org/10.1145/3065386)

## 13. Nobel’e giden fikir
- Öğrenme hedefi: Hopfield ağının bozuk bir örüntüyü nasıl tamamladığını anlatabilmek.
- Ana kavram: Enerjiyi azaltan küçük kararlar, saklanan hatırayı geri getirir.
- Görsel mekanizma: 49 levha bir harf saklar. Her adımda bir levha komşularına bakıp döner; enerji düşer.
- Formül: `E=-\tfrac12\sum_{i}\sum_{j}w_{ij}\,s_i\,s_j` · semboller: `E` enerji: düzensizliğin ölçüsü; `s_i` i. levha: +1 dolu, −1 boş; `w_{ij}` i ile j arasındaki bağlantı; `i,\;j` levha sıraları, 1–49
- Günlük örnek: Eski bir şarkının iki notasını duyunca gerisini hatırlamak gibi.
- Benzetmenin sınırı: Siz şarkıyı duygusuyla hatırlarsınız. Bu ağ yalnızca sakladığı iki desenden yakın olanına kayar; çok bozulursa yanlışına varabilir.
- Bilimsel sınır: İki desen saklayan 49 düğümlü gerçek hesap. Ödül iki bilim insanının katkılarına verildi; “yapay zekâ Nobel aldı” demek yanlıştır.
- Çıkarım: Hafıza tek bir yerde değil, bağlantıların bütününde durabilir.
- Kaynak: Hopfield (1982) kuralı. · [Nobel duyurusu](https://www.nobelprize.org/prizes/physics/2024/press-release/) · [Hopfield, 1982](https://doi.org/10.1073/pnas.79.8.2554)

## 14. Model nedir?
- Öğrenme hedefi: Sabit parametrelerle değişen girdiyi ayırt edebilmek.
- Ana kavram: Model, sabit sayılarla çalışan bir fonksiyondur.
- Görsel mekanizma: Aynı ağırlık katlarından iki ayrı cümle geçer; taşlar kımıldamaz, çıktı değişir.
- Formül: `p=f_{\theta}(x)` · semboller: `x` girdi: cümle; `\theta` 5.338 parametrenin tümü; kullanım sırasında sabit; `f` hesabın tarifi: hangi kat, hangi sırayla; `p` sözlükteki 26 parçanın olasılıkları
- Günlük örnek: Akort edilmiş bir piyano gibi. Teller yerinde durur; hangi tuşa bastığınız değişince ses değişir.
- Benzetmenin sınırı: Piyano her tuşa tek ses verir. Model bütün girdiyi birlikte işler ve bir olasılık dağılımı üretir.
- Bilimsel sınır: Oyuncak ölçekte ama gerçekten eğitilmiş bir modeldir. Bugünkü büyük modellerde milyarlarca parametre bulunur; hava durumunu bilmez, yalnızca örnek cümlelerin düzenini öğrenmiştir.
- Çıkarım: Model bir bilgi deposu değil, girdiyi çıktıya çeviren sabit bir hesaptır.
- Kaynak: Genesis Tiny Decoder; ileri hesap tarayıcıda, bağımsız NumPy kaydıyla karşılaştırılmıştır.

## 15. Bir hata, bir düzeltme
- Öğrenme hedefi: Bir ağırlığın tek güncellemesini elle hesaplayabilmek.
- Ana kavram: Hatanın karesi ve onu küçülten adım.
- Görsel mekanizma: Yüzey, ağırlığın her değerinde kaybın büyüklüğüdür; derinlik girdinin değeridir. Top tek ayarın kendisidir.
- Formül: `\begin{gathered}L=(wx-y)^2\\ w'=w-\eta\,\tfrac{\partial L}{\partial w}\end{gathered}` · semboller: `w` ağırlık, önce 2; `w'` yeni ağırlık, 2,4; `x` girdi, 2; `y` doğru cevap, 6; `L` kayıp: hatanın karesi; `\eta` adım boyu, 0,05; `\tfrac{\partial L}{\partial w}` eğim: 2x(wx − y) = −8
- Günlük örnek: Çorbanın tuzu eksik. Bir çimdik atar, tadar, bir çimdik daha atarsınız; bütün tuzluğu dökmezsiniz.
- Benzetmenin sınırı: Dil damağınız tek ölçüdür. Modelde ise hangi ayarın ne kadar döneceğini eğim söyler, damak değil.
- Bilimsel sınır: Tek örnek, tek ağırlık. Gerçek eğitimde milyonlarca örnek ve milyarlarca ağırlık birlikte güncellenir.
- Çıkarım: Öğrenmek; yanılmak, yanılgıyı ölçmek ve ayarı biraz düzeltmektir.
- Kaynak: Hesap: src/data/ogrenme.mjs.

## 16. Öğrenmek, yokuş aşağı yürümektir
- Öğrenme hedefi: Bir güncelleme adımını sayılarla izleyip öğrenme oranının etkisini söyleyebilmek.
- Ana kavram: Kayıp yüzeyi ve gradyan inişi.
- Görsel mekanizma: Yüzeyin yüksekliği hesaplanan L(w, b). Topun her adımı gerçek bir güncellemedir.
- Formül: `\begin{gathered}\theta\leftarrow\theta-\eta\,\nabla L(\theta)\\[2pt] L=\tfrac1n\textstyle\sum_{i=1}^{n}(wx_i+b-y_i)^2\end{gathered}` · semboller: `\theta` ayarlar: w ve b; `L` kayıp: ortalama karesel hata; `\nabla L` gradyan: hatanın en hızlı arttığı yön; `-` eksi: o yönün tersine git; `\eta` öğrenme oranı: adım boyu, 0,1; `x_i,\;y_i` i. örnek: sayfa, süre; `n` örnek sayısı, 5
- Günlük örnek: Duşta suyu ayarlamak gibi: biraz çevirir, elinizle yoklar, yanlış yöne gittiyse geri alırsınız. Fazla çevirirseniz bir donar bir yanarsınız.
- Benzetmenin sınırı: Duşta iki vana var, burada da iki ayar. Gerçek modellerde milyarlarca ayar aynı anda döner; bu vadi çizilemez.
- Bilimsel sınır: Beş kurgu kayıtlı, iki parametreli gerçek hesap. Büyük modellerin yüzeyi bu kadar düzgün bir çanak değildir.
- Çıkarım: Öğrenme, hatayı azaltan küçük düzeltmelerin birikmesidir.
- Kaynak: Hesap: src/calc.ts; gradyan sonlu farkla sınanmıştır. · [Rumelhart, Hinton, Williams, 1986](https://doi.org/10.1038/323533a0)

## 17. Adım ne kadar büyük olmalı?
- Öğrenme hedefi: Öğrenme oranının küçük, uygun ve büyük değerlerinde ne olacağını söyleyebilmek.
- Ana kavram: Öğrenme oranı.
- Görsel mekanizma: Yüzeydeki her nokta, bir adım boyu ile bir adım sayısının sonunda kalan hatadır.
- Formül: `e_t=(1-\eta\lambda)^t\,e_0,\qquad |1-\eta\lambda|<1\iff 0<\eta<\tfrac{2}{\lambda}` · semboller: `e_t` t. adımdaki hata; `\eta` adım boyu; `\lambda` yüzeyin eğriliği, burada 1; `t` adım sayısı
- Günlük örnek: Duşun sıcaklığını ayarlarken musluğu fazla çevirirseniz bir kaynar bir donar.
- Benzetmenin sınırı: Musluğun en iyi ayarı bellidir. Büyük modelde uygun adım, eğitim boyunca değişir.
- Bilimsel sınır: Tek değişkenli, karesel bir örnek. Gerçek yüzeylerde eğrilik her yönde farklıdır.
- Çıkarım: Hız, doğru adımla kazanılır; en büyük adımla değil.
- Kaynak: src/ileri-hesap.ts. · [Goodfellow vd., 8. bölüm](https://www.deeplearningbook.org/contents/optimization.html)

## 18. Dar vadide hız biriktirmek
- Öğrenme hedefi: Geçmiş adımların ortalamasının dar vadide yolu neden kısalttığını açıklayabilmek.
- Ana kavram: Momentum.
- Görsel mekanizma: Bakır yol momentumsuz, mavi yol momentumlu iniştir; ikisi de gerçek hesaptır.
- Formül: `v\leftarrow\beta v+\nabla L,\qquad \theta\leftarrow\theta-\eta v` · semboller: `v` biriken hız; `\beta` hafıza payı: 0,8; `\nabla L` o anki eğim; `\eta` adım boyu: 0,045; `\theta` ayarlar
- Günlük örnek: Kızakla inerken küçük tümseklerde durmazsınız; biriken hız sizi taşır.
- Benzetmenin sınırı: Kızak dibi geçip karşı yamaca çıkabilir. Momentum da fazla olursa hedefi aşar.
- Bilimsel sınır: İki değişkenli karesel bir vadi. Büyük modellerde Adam gibi daha gelişmiş yöntemler kullanılır.
- Çıkarım: Geçmiş adımların ortalaması, tek adımdan daha iyi yol gösterir.
- Kaynak: src/ileri-hesap.ts. · [Goh, 2017](https://distill.pub/2017/momentum/)

## 19. Hata geriye doğru yürür
- Öğrenme hedefi: Geri yayılımın her ağırlığa düşen payı zincir kuralıyla bulduğunu açıklayabilmek.
- Ana kavram: Zincir kuralı ile gradyan.
- Görsel mekanizma: 29 ağırlık matrisi levha levha dizilir. Dalga sondan başa gider; her taş kendi gerçek gradyanıyla parlar.
- Formül: `\frac{\partial L}{\partial U_{k}}=\frac{\partial L}{\partial s}\cdot\frac{\partial s}{\partial U_{k}}=(p-1)\,h_k` · semboller: `L` kayıp: −ln p; `p` “soğuk” olasılığı, 0,473; `s` “soğuk” ham skoru; `U_k` değişen ağırlık; `h_k` ağırlığa gelen değer, 3,185; `k` bileşenin sırası, 4; `\partial` küçük değişimin etkisi
- Günlük örnek: Bir pastanın neden kabarmadığını sondan başa düşünmek gibi: fırın mı, çırpma mı, un mu? Her adımın payına bakarsınız.
- Benzetmenin sınırı: Aşçı tahmin yürütür. Burada pay, türevle kesin hesaplanır; “suçlu” aranmaz, yalnızca etki ölçülür.
- Bilimsel sınır: 5.338 gradyanın tamamı gerçek modelden hesaplanmıştır; parlaklık küçük değerler görünsün diye sıkıştırılmıştır. Son adımda yalnızca tek ağırlık değiştirilmiştir.
- Çıkarım: Hata tek geçişte geriye dağıtılır: her ağırlık kendi payını öğrenir.
- Kaynak: tools/egitim_izi.py; sonlu farkla sınanmıştır. · [Rumelhart vd., 1986](https://doi.org/10.1038/323533a0)

## 20. Bir modeli gerçekten eğittik
- Öğrenme hedefi: Eğitim boyunca ağırlıkların ve kaybın birlikte değiştiğini okuyabilmek.
- Ana kavram: Tekrarlanan güncellemelerle rastgele sayılar düzen kazanır.
- Görsel mekanizma: Her taş bir ağırlıktır. Yükseklikler eğitimin yedi ayrı anından alınmış gerçek değerlerdir.
- Formül: `L=-\frac1n\sum_{i=1}^{n}\ln p_i` · semboller: `L` çapraz entropi kaybı; `p_i` doğru sözcüğe verilen olasılık; `n` tahmin edilen sözcük sayısı; `i` sözcüğün sırası; `\ln` doğal logaritma
- Günlük örnek: Yeni taşındığınız mahallede yolları bulmak gibi: ilk hafta çok şey öğrenirsiniz, sonraki aylarda yalnızca kestirmeleri.
- Benzetmenin sınırı: Mahalleyi gezip görürsünüz. Model ise yalnızca 326 cümleyi gördü; hava durumunu değil, cümlelerin düzenini öğrendi.
- Bilimsel sınır: Eğitim aynı tohumla yeniden koşulmuş, dondurulmuş modele 10⁻¹³ içinde ulaşılmıştır. Ayrı sınama verisi yoktur; başarı iddiası değildir.
- Çıkarım: Model programlanmadı; örneklere bakarak ayarlandı.
- Kaynak: 326 cümle, 16 kalıp, Adam, tohum 261226. · [Kingma ve Ba, 2014](https://arxiv.org/abs/1412.6980)

## 21. Daha büyük mü, daha çok okumuş mu?
- Öğrenme hedefi: Model boyutu ile eğitim verisinin birlikte büyümesi gerektiğini bir örnekle anlatabilmek.
- Ana kavram: Ölçekleme.
- Görsel mekanizma: Tepenin yüksekliği parametre sayısı, tabanının alanı okunan metin miktarıdır.
- Formül: `\frac{D}{N}=\frac{1400}{70}=20` · semboller: `D` okunan metin (milyar parça); `N` parametre sayısı (milyar); `1400` Chinchilla’nın okuduğu; `70` Chinchilla’nın boyu
- Günlük örnek: Büyük bir kütüphane binası yaptırıp rafları boş bırakmak gibi.
- Benzetmenin sınırı: Boş rafı görürsünüz. Bir modelin az mı okuduğunu ise tanıtım sayfasından anlayamazsınız.
- Bilimsel sınır: 2022 tarihli bir karşılaştırma. Sonraki modeller başka oranlar ve başka eğitim yöntemleri kullanıyor.
- Çıkarım: Parametre sayısı tek başına başarı ölçüsü değildir.
- Kaynak: [Hoffmann vd., 2022](https://arxiv.org/abs/2203.15556)

## 22. Bir modeli eğitmek kaç işlem?
- Öğrenme hedefi: Parametre ve parça sayısından bir eğitimin işlem sayısını kestirebilmek.
- Ana kavram: Eğitim hesabı.
- Görsel mekanizma: Yüzey 6ND çarpımıdır; iki top iki gerçek modeldir.
- Formül: `C\approx 6\,N\,D` · semboller: `C` eğitimdeki toplam işlem; `N` parametre sayısı; `D` okunan parça sayısı; `6` ileri geçiş 2, geri geçiş 4 işlem
- Günlük örnek: Aynı bütçeyle büyük bir ev ya da küçük ev ve iyi eşya alabilirsiniz.
- Benzetmenin sınırı: Evde seçim zevk meselesidir. Burada hangi karışımın iyi olduğu ölçülebilir.
- Bilimsel sınır: Yaklaşık bir kuraldır; mimariye göre değişir.
- Çıkarım: Başarı yalnız büyüklükten değil, hesabın nasıl paylaştırıldığından gelir.
- Kaynak: src/ileri-hesap.ts. · [Kaplan vd., 2020](https://arxiv.org/abs/2001.08361) · [Hoffmann vd., 2022](https://arxiv.org/abs/2203.15556)

## 23. Sınav sorusunu önceden göstermeyin
- Öğrenme hedefi: Eğitim, doğrulama ve sınav verisinin neden ayrıldığını açıklayabilmek.
- Ana kavram: Veri bölme.
- Görsel mekanizma: 5.338 taş üç bloğa ayrılır. Sınav bloğu cam altında kilitlidir; yalnız en sonda bir kez açılır.
- Günlük örnek: Direksiyon sınavının güzergâhı önceden söylenmez. Söylenirse yol değil, ezber ölçülür.
- Benzetmenin sınırı: Sürücü adayı yeni yolu tanımadığını söyler. Model, sınav sorusunu daha önce gördüyse size haber vermez.
- Bilimsel sınır: Yüzde 80, 10, 10 yaygın bir seçimdir, kural değildir. Zamanla değişen veride ayırma tarihe göre yapılır.
- Çıkarım: Notu veren de soruyu yazan da aynıysa not anlamsızdır.
- Kaynak: src/yeni-hesap.ts. · [Goodfellow vd., 5. bölüm](https://www.deeplearningbook.org/contents/ml.html)

## 24. Ezber başka, öğrenme başka
- Öğrenme hedefi: Eğitim ve sınama başarısını ayırıp ezberi fark edebilmek.
- Ana kavram: Genelleme ve kapasite.
- Görsel mekanizma: Yüzey, modelin her noktada verdiği cevaptır. Dikmeler gerçek örneklerdir.
- Formül: `\text{başarı}=\frac{\text{doğru cevap}}{\text{toplam örnek}}` · semboller: `\text{eğitim}` 48 örnek: model bunlara bakarak ayarlandı; `\text{sınama}` 192 örnek: eğitimde hiç gösterilmedi; `\text{doğru}` model ile etiket aynı; `\text{toplam}` o gruptaki örnek sayısı
- Günlük örnek: Geçen yılın sorularını ezberleyen öğrenci, aynı sorularda tam puan alır; yeni soruda takılır.
- Benzetmenin sınırı: Öğrenci ezberlediğini bilir. Model bilmez; aradaki farkı ancak ayrı bir sınavla siz görürsünüz.
- Bilimsel sınır: İki küçük ağla yapılmış sentetik bir deney; etiketlerin %15’i kasıtlı bozuktur. Dil modeli değildir; büyük model her zaman ezberler sonucu çıkmaz.
- Çıkarım: Başarıyı, modelin daha önce görmediği örneklerde ölçün.
- Kaynak: Bölme: 48 eğitim, 128 doğrulama, 192 sınama. · [Goodfellow vd., Deep Learning, 5. bölüm](https://www.deeplearningbook.org/contents/ml.html)

## 25. Fazla basit ile fazla karmaşık arasında
- Öğrenme hedefi: Yanlılık ile varyansı ayırıp toplam hatanın en düşük olduğu karmaşıklığı bulabilmek.
- Ana kavram: Yanlılık ve varyans.
- Görsel mekanizma: Her derece 200 ayrı veri kümesiyle yeniden eğitildi; sırtlar yanlılık, varyans, toplam ve eğitim hatasıdır.
- Formül: `\mathbb{E}\big[(y-\hat f)^2\big]=\underbrace{(f-\mathbb{E}\hat f)^2}_{\text{yanlılık}^2}+\underbrace{\mathbb{V}[\hat f]}_{\text{varyans}}+\sigma^2` · semboller: `f` gerçek işlev; `\hat f` öğrenilen işlev; `\sigma^2` azaltılamaz gürültü: 0,09; `\mathbb{E}` yinelenen denemelerin ortalaması
- Günlük örnek: Terzi ölçüyü çok bol alırsa üstünüze oturmaz, her kırışığı ölçerse kıpırdayamazsınız.
- Benzetmenin sınırı: Terzi sizi görür. Model gerçeği görmez; yalnız gürültülü örnekleri görür.
- Bilimsel sınır: Çok büyük sinir ağlarında hata ikinci kez inebilir; bu klasik resim orada tek başına yetmez.
- Çıkarım: Doğru karmaşıklık, eğitimde değil yeni örnekte belli olur.
- Kaynak: src/ileri-hesap.ts. · [Belkin vd., 2019](https://arxiv.org/abs/1812.11118)

## 26. Sadeliğe verilen ödül
- Öğrenme hedefi: Ağırlık cezasının yeni örneklerdeki hatayı nasıl düşürdüğünü gösterebilmek.
- Ana kavram: Düzenlileştirme.
- Görsel mekanizma: Yüzey, hata ile cezanın toplamıdır; ceza arttıkça en düşük nokta kayar.
- Formül: `\hat\theta=\arg\min_\theta\;L(\theta)+\tfrac{\lambda}{2}\lVert\theta\rVert^2` · semboller: `L` eğitim hatası; `\lambda` cezanın ağırlığı; `\lVert\theta\rVert` ağırlıkların büyüklüğü; `\hat\theta` seçilen ayarlar
- Günlük örnek: Bavula sınır koyunca gerçekten gereken eşya kalır.
- Benzetmenin sınırı: Bavulda sınırı havayolu koyar. Burada cezanın büyüklüğünü siz denersiniz.
- Bilimsel sınır: İki ağırlıklı karesel örnek.
- Çıkarım: En iyi uyan model değil, gereği kadar uyan model geneller.
- Kaynak: src/ileri-hesap.ts. · [Goodfellow vd., 7. bölüm](https://www.deeplearningbook.org/contents/regularization.html)

## 27. Kimse söylemeden gruplamak
- Öğrenme hedefi: Etiketsiz veride grupların nasıl bulunduğunu adım adım anlatabilmek.
- Ana kavram: Denetimsiz öğrenme, k-ortalama.
- Görsel mekanizma: 1.500 nokta ve üç direk. Her nokta en yakın direğin rengini alır, direk kendi grubunun ortasına yürür.
- Formül: `\mu_k=\frac{1}{|S_k|}\sum_{x\in S_k}x` · semboller: `\mu_k` k. direğin yeni yeri; `S_k` o direğe bağlı noktalar; `|S_k|` kaç nokta bağlı; `x` bir noktanın konumu
- Günlük örnek: Düğünde kimse yer göstermese de akrabalar kendiliğinden aynı masalarda toplanır.
- Benzetmenin sınırı: Akrabalar neden bir arada olduğunu bilir. Algoritma yalnız yakınlığı bilir; gruba adı siz verirsiniz.
- Bilimsel sınır: Noktalar kurgudur ve üç küme bilerek kuruldu. Grup sayısını da biz söyledik.
- Çıkarım: Makine grubu bulur; anlamını insan koyar.
- Kaynak: src/yeni-hesap.ts. · [Lloyd, 1982](https://doi.org/10.1109/TIT.1982.1056489)

## 28. Ödülle öğrenmek
- Öğrenme hedefi: Bir ajanın deneme ve ödülle nasıl yol bulduğunu açıklayabilmek.
- Ana kavram: Pekiştirmeli öğrenme.
- Görsel mekanizma: Yükseklik, öğrenilen değerdir. Toplar öğrenilen on bir adımlık yolu, koyu bölgeler duvarları gösterir.
- Formül: `Q\leftarrow Q+\alpha\,(r+\gamma\max Q'-Q)` · semboller: `Q` bu adımın tahmini değeri; `r` alınan puan: −1 ya da +20; `\alpha` öğrenme hızı: 0,35; `\gamma` geleceğin ağırlığı: 0,97; `Q'` varılan yerin değeri
- Günlük örnek: Köpeğe otur demeyi ödül mamasıyla öğretirsiniz; mamayı yanlış anda verirseniz yanlış şeyi öğrenir.
- Benzetmenin sınırı: Köpek sizi memnun etmek ister. Robot yalnız puanı büyütür; puan kötü tanımlandıysa kötü işi kusursuz yapar.
- Bilimsel sınır: Yetmiş karelik kurgu depo. Gerçek robotta deneme pahalı ve tehlikeli olabilir.
- Çıkarım: Neyi ödüllendirirseniz onu alırsınız, istediğinizi değil.
- Kaynak: src/yeni-hesap.ts. · [Sutton ve Barto, 2018](http://incompleteideas.net/book/the-book-2nd.html)

## 29. İki soruda karar
- Öğrenme hedefi: Bir karar ağacının soruları nasıl seçtiğini ve neden açıklanabilir olduğunu söyleyebilmek.
- Ana kavram: Karar ağacı.
- Görsel mekanizma: 60 dosya tek bir düzlemde durur. Her soru düzlemi bir kez böler; iki kesikten sonra üç parça kalır.
- Formül: `G=2p(1-p)` · semboller: `G` karışıklık: 0 ise grup tertemiz; `p` gruptaki “uzadı” payı; `1-p` “uzamadı” payı; `2` iki sınıf olduğu için
- Günlük örnek: Eczacı önce “Kaç yaşında?” diye sorar, sonra “Alerjisi var mı?” Sorunun sırası boşuna değildir.
- Benzetmenin sınırı: Eczacı ağacın dışına çıkıp doktora gönderebilir. Ağaç, hiç görmediği durumda da bir kaba atar.
- Bilimsel sınır: Dosyalar kurgudur ve etiketlerin bir bölümü bilerek bozuldu. Aynı veriyle ölçülen başarı iyimserdir.
- Çıkarım: Bazen en iyi model, iki soruyla açıklanabilen modeldir.
- Kaynak: src/yeni-hesap.ts. · [Quinlan, 1986](https://doi.org/10.1007/BF00116251)

## 30. Aynı özet, dört ayrı hikâye
- Öğrenme hedefi: Özet sayıların veriyi gizleyebileceğini göstererek grafiğe bakma alışkanlığı kazandırmak.
- Ana kavram: Özet istatistiğin sınırı.
- Görsel mekanizma: Dört levhada dört gerçek veri kümesi. Ortalama, ilişki ve doğru aynıdır; noktaların dizilişi bambaşkadır.
- Formül: `r=\frac{\sum(x-\bar x)(y-\bar y)}{\sqrt{\sum(x-\bar x)^2\sum(y-\bar y)^2}}` · semboller: `r` ilişki: −1 ile 1 arası; `x,y` bir kaydın iki değeri; `\bar x` x ortalaması: 9; `\bar y` y ortalaması: 7,50
- Günlük örnek: Dört evde de ortalama yaş otuz beş olabilir: birinde iki genç çift, birinde nine ile torun.
- Benzetmenin sınırı: Kapıyı çalınca evde kimin oturduğunu görürsünüz. Özet raporda çalınacak kapı yoktur.
- Bilimsel sınır: Anscombe bu dört kümeyi 1973’te tam da bu uyarı için kurdu; doğal ölçüm değildir.
- Çıkarım: Yapay zekâ özet verdiğinde grafiği de isteyin.
- Kaynak: src/yeni-hesap.ts. · [Anscombe, 1973](https://doi.org/10.1080/00031305.1973.10478966)

## 31. Kaç örnek yeter?
- Öğrenme hedefi: Örnek sayısı artınca belirsizliğin hangi hızla azaldığını hesaplayabilmek.
- Ana kavram: Merkezî limit.
- Görsel mekanizma: Derinlik örnek sayısı, yükseklik ortalamanın olasılık yoğunluğudur.
- Formül: `\mathrm{se}(\bar x)=\frac{\sigma}{\sqrt n},\qquad \sqrt n\,\frac{\bar x-\mu}{\sigma}\to\mathcal N(0,1)` · semboller: `\bar x` örneklem ortalaması; `\sigma` tek ölçümün oynaklığı; `n` örnek sayısı; `\mu` gerçek ortalama
- Günlük örnek: Bir kaşık çorbayla tuzunu anlarsınız; tek pirinç tanesiyle anlayamazsınız.
- Benzetmenin sınırı: Çorba karıştırılmıştır. Örnekleriniz tek mahalledense sayı artsa da yanılırsınız.
- Bilimsel sınır: Bağımsız örnek varsayılır. Çok aykırı değerli verilerde yakınsama daha yavaştır.
- Çıkarım: Örnek sayısı belirsizliği azaltır, taraflılığı azaltmaz.
- Kaynak: src/ileri-hesap.ts. · [NIST e-Handbook](https://www.itl.nist.gov/div898/handbook/)

## 32. Kanıt geldikçe inanç değişir
- Öğrenme hedefi: Yeni kanıt geldikçe bir oran hakkındaki inancı güncelleyebilmek.
- Ana kavram: Bayes güncellemesi.
- Görsel mekanizma: Yatay eksen oran, derinlik deneme sayısı, yükseklik inancın yoğunluğudur.
- Formül: `p(\theta\mid k,n)=\frac{\theta^{k}(1-\theta)^{n-k}}{B(k+1,\,n-k+1)}` · semboller: `\theta` bilinmeyen başarı oranı; `k` başarı sayısı; `n` deneme sayısı; `B` eğrinin altını 1 yapan sabit
- Günlük örnek: Yeni açılan lokantaya ilk yemekte karar vermezsiniz; onuncu gidişte kanaatiniz sağlamdır.
- Benzetmenin sınırı: Lokantanın aşçısı değişebilir. Hesap, oranın sabit kaldığını varsayar.
- Bilimsel sınır: Başlangıçta bütün oranlar eşit sayıldı; başka bir başlangıç az veride sonucu değiştirir.
- Çıkarım: Oran kadar, o oranın kaç denemeden çıktığı da bilgidir.
- Kaynak: src/ileri-hesap.ts. · [Goodfellow vd., 3. bölüm](https://www.deeplearningbook.org/contents/prob.html)

## 33. Yakalama %90, ama alarmların çoğu yanlış
- Öğrenme hedefi: Az görülen bir olayda alarmın neden çoğunlukla yanlış çıktığını hesaplayabilmek.
- Ana kavram: Taban oran.
- Görsel mekanizma: Diskteki her nokta bir işlemdir; alarm verenler yükselip ayrılır.
- Formül: `P(S\mid A)=\frac{DP}{DP+YP}` · semboller: `S` gerçekten sorunlu işlem; `A` çalan alarm; `DP` doğru alarm: 18; `YP` yanlış alarm: 99
- Günlük örnek: Duman alarmı yılda yüz kez kızarmış ekmeğe öter, bir kez yangına.
- Benzetmenin sınırı: Mutfağa bakıp ekmeği görürsünüz. Bir işlemin gerçekten sorunlu olup olmadığını anlamak ise saatler alabilir.
- Bilimsel sınır: Oranlar kurgudur; hesap gerçektir. Her sistemde yakalama ve yanlış alarm payı ayrıca ölçülür.
- Çıkarım: “%90’ını yakalıyor” sözünü duyunca sorun: alarmların kaçı gerçek?
- Kaynak: src/yeni-hesap.ts. · [Gigerenzer vd., 2007](https://doi.org/10.1111/j.1539-6053.2008.00033.x)

## 34. Her yakalayışın bir yanlış alarmı var
- Öğrenme hedefi: Eşik değişince yakalama ile yanlış alarmın birlikte nasıl değiştiğini okuyabilmek.
- Ana kavram: ROC eğrisi.
- Görsel mekanizma: Yatay eksen yanlış alarm oranı, derinlik ayrım gücü, yükseklik yakalama oranıdır.
- Formül: `\mathrm{AUC}=P(s_{+}>s_{-})=\Phi\!\left(\frac{d'}{\sqrt2}\right)` · semboller: `d'` iki grubun ayrımı; `s_+` sorunlu işlemin puanı; `s_-` sağlam işlemin puanı; `\Phi` çan eğrisinin birikimli işlevi
- Günlük örnek: Duman dedektörünü çok duyarlı yaparsanız tost makinesine de öter.
- Benzetmenin sınırı: Dedektörün ayarı fabrikada yapılır. Burada eşiği işin bedeline göre siz seçersiniz.
- Bilimsel sınır: İki grubun puanları çan eğrisi varsayıldı.
- Çıkarım: “Kaç yakalıyor?” sorusu tek başına eksiktir; “kaç boşa çalıyor?” da sorulmalı.
- Kaynak: src/ileri-hesap.ts. · [Fawcett, 2006](https://doi.org/10.1016/j.patrec.2005.10.010)

## 35. Belirsizlik ölçülebilir
- Öğrenme hedefi: Bir dağılımın belirsizliğini bit cinsinden hesaplayabilmek.
- Ana kavram: Shannon entropisi.
- Görsel mekanizma: Üçgenin üstündeki yükseklik, o dağılımın entropisidir.
- Formül: `H(p)=-\sum_i p_i\log_2 p_i` · semboller: `H` entropi (bit); `p_i` i. adayın olasılığı; `\log_2` iki tabanında logaritma; `i` adayların sırası
- Günlük örnek: “Evet mi hayır mı?” sorusunun cevabı bir bit eder. Cevabı zaten biliyorsanız sıfır bit.
- Benzetmenin sınırı: Bit, cevabın önemini ölçmez. Yalnız ne kadar beklenmedik olduğunu ölçer.
- Bilimsel sınır: Gösterim üç adaylıdır. Modelimizin 26, büyük modellerin on binlerce adayı vardır.
- Çıkarım: Belirsizlik bir his değil, birimi olan bir büyüklüktür.
- Kaynak: src/ileri-hesap.ts. · [Shannon, 1948](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

## 36. İki dağılım ne kadar farklı?
- Öğrenme hedefi: İki dağılımın farkını ölçüp ölçünün yöne bağlı olduğunu gösterebilmek.
- Ana kavram: KL sapması.
- Görsel mekanizma: Yatay eksenler p ve q, yükseklik iki seçenekli durumda sapmadır; duvar kesilmiştir.
- Formül: `D_{\mathrm{KL}}(p\Vert q)=\sum_i p_i\log_2\frac{p_i}{q_i}=H(p,q)-H(p)` · semboller: `p` gerçek dağılım; `q` modelin dağılımı; `H(p,q)` çapraz entropi; `H(p)` entropi
- Günlük örnek: Yanlış şehrin haritasıyla gezmek gibi: yol bulursunuz ama fazladan yürürsünüz.
- Benzetmenin sınırı: Haritada iki yöndeki fazlalık aynıdır. KL sapması iki yönde farklı çıkar.
- Bilimsel sınır: Uzaklık değildir: bakışımsızdır. q sıfırken sonsuza gider, çizimde kesildi.
- Çıkarım: Kayıp işlevi, gerçek ile tahmin arasındaki bu fazladan bedeldir.
- Kaynak: src/ileri-hesap.ts. · [Kullback ve Leibler, 1951](https://doi.org/10.1214/aoms/1177729694)

## 37. Genel modelden işe uygun modele
- Öğrenme hedefi: Ön eğitim, ince ayar ve tercih eğitimini sırasıyla ayırt edebilmek.
- Ana kavram: Aynı modelin davranışı, az sayıda ek örnekle kaydırılır.
- Görsel mekanizma: Dört sırt dört sözcüktür; derinlik eğitim adımı, yükseklik olasılıktır.
- Formül: `L=\ln\!\big(1+e^{-(s_a-s_b)}\big)` · semboller: `L` tercih kaybı; `s_a` beğenilen cevabın skoru; `s_b` beğenilmeyenin skoru; `e` sabit sayı, yaklaşık 2,718; `s_a-s_b` ara: −0,67’den 1,41’e
- Günlük örnek: Ehliyet genel eğitimdir. Otobüs kullanmak ayrı bir eğitim, “yolcu sert fren sevmez” geri bildirimi ise üçüncüsü.
- Benzetmenin sınırı: Sürücü neden sert fren yapılmayacağını anlar. Model yalnızca hangi cevabın beğenildiğini sayısal olarak görür.
- Bilimsel sınır: Yalnızca çıktı kaydırmaları güncellenen küçük, gerçek bir gösterimdir. Büyük modellerde yöntemler farklı ve çok daha kapsamlıdır.
- Çıkarım: Modelin “huyu”, eğitimin son aşamalarında seçilen örneklerle şekillenir.
- Kaynak: src/data/ogrenme.mjs. · [Ouyang vd., 2022](https://arxiv.org/abs/2203.02155)

## 38. Bütün modeli değiştirmeden uyarlamak
- Öğrenme hedefi: Küçük bir ekle uyarlamanın kaç sayı eğittiğini tam eğitimle karşılaştırabilmek.
- Ana kavram: LoRA uyarlaması.
- Görsel mekanizma: Zemin donmuş tablodur; kenardaki iki şerit eğitilen sayılardır. Şerit kalınlığı görünsün diye büyütüldü.
- Formül: `W'=W+BA,\qquad B\in\mathbb R^{d\times r},\;A\in\mathbb R^{r\times d}` · semboller: `W` donmuş ağırlıklar; `B,A` eğitilen iki ince tablo; `r` şerit genişliği: 8; `d` tablo kenarı: 4.096
- Günlük örnek: Paltoyu yeniden diktirmezsiniz; kolunu kısaltmak yeter.
- Benzetmenin sınırı: Terzi yalnız kola dokunur. Şeritler ise tablonun tamamını etkiler, ama az sayıda yönde.
- Bilimsel sınır: Kaliteye etkisi göreve ve r değerine bağlıdır.
- Çıkarım: Uyarlamak, baştan eğitmekten çok daha az sayı ister.
- Kaynak: src/ileri-hesap.ts. · [Hu vd., 2021](https://arxiv.org/abs/2106.09685)

## 39. Metin parçalara ayrılır
- Öğrenme hedefi: Modelin sözcük değil, numaralı parçalar okuduğunu söyleyebilmek.
- Ana kavram: Token ve sözlük kimliği.
- Görsel mekanizma: Taşlardan kabartma bir metin parçalara ayrılır, sonra yerini gerçek sözlük numaralarına bırakır.
- Formül: `(t_1,t_2,t_3)=(6,\,9,\,24)` · semboller: `t_1` “bugün”ün numarası; `t_2` “hava”nın numarası; `t_3` “çok”un numarası; `1,2,3` cümledeki sıra
- Günlük örnek: Vestiyere paltonuzu verirsiniz, elinize bir numara gelir. Görevli paltoyu değil numarayı takip eder.
- Benzetmenin sınırı: Vestiyer numarası rastgeledir, her seferinde değişir. Token numarası ise sözlükte sabittir.
- Bilimsel sınır: “Ankara’da” örneğindeki bölünme temsilîdir; her model metni kendi sözlüğüne göre böler. 6, 9 ve 24 küçük modelin gerçek numaralarıdır.
- Çıkarım: Model kelime okumaz; numaralı parçalarla hesap yapar.
- Kaynak: Genesis Tiny Decoder sözlüğü, 26 parça. · [Sennrich vd., 2016](https://arxiv.org/abs/1508.07909)

## 40. Harf önce bayta döner
- Öğrenme hedefi: Bir harfin bellekte sayıya nasıl çevrildiğini ve Türkçe harflerin neden daha çok yer tuttuğunu söyleyebilmek.
- Ana kavram: Karakter kodlama.
- Görsel mekanizma: Beş harf beş sütundur. Altlarında sekiz anahtarlık sıralar: yanan anahtar 1, sönük 0.
- Günlük örnek: Telgrafta “ş” yoktu; “S” yazılır, okuyan düzeltirdi.
- Benzetmenin sınırı: Telgraf memuru sözcüğü tanıdığı için düzeltirdi. Yanlış tabloyla açılan dosyayı kimse kendiliğinden düzeltmez.
- Bilimsel sınır: UTF-8 anlatıldı. Dil modellerinin parçaları harf ya da bayttan büyük olabilir.
- Çıkarım: Dosya bozuk görünüyorsa önce kodlamaya bakın: UTF-8.
- Kaynak: src/yeni-hesap.ts. · [UTF-8 belgesi, RFC 3629](https://www.rfc-editor.org/rfc/rfc3629)

## 41. Sözcüklerin yedide biri, metnin yarısı
- Öğrenme hedefi: Sözcük sıklığının dağılımını gerçek bir metinde gösterebilmek.
- Ana kavram: Zipf yasası.
- Görsel mekanizma: Merkezden uzaklık sıklık sırasının logaritması, yükseklik sözcüğün kaç kez geçtiğidir.
- Formül: `f(r)\approx\frac{f(1)}{r^{s}}` · semboller: `f(r)` r. sıradaki sözcüğün sayısı; `r` sıklık sırası; `f(1)` en sık sözcük: 143; `s` düşüş hızı: çoğu dilde 1’e yakın
- Günlük örnek: Mutfakta her gün aynı iki tencereyi kullanırsınız; dolabın arkasındakiler yılda bir çıkar.
- Benzetmenin sınırı: Az kullandığınız tencereyi yine de tanırsınız. Model az gördüğü sözcükte belirgin biçimde zayıflar.
- Bilimsel sınır: Küçük bir ders metni; oranlar başka metinde değişir. Türkçede ekler farklı sözcük sayısını artırır.
- Çıkarım: Nadir konu, nadir sözcük demektir: orada modele daha az güvenin.
- Kaynak: src/yeni-hesap.ts. · [Piantadosi, 2014](https://doi.org/10.3758/s13423-014-0585-6)

## 42. Yalnız son sözcüğe bakarsanız
- Öğrenme hedefi: Sayarak tahmin ile bağlama bakarak tahmin arasındaki farkı gerçek sayımlarla gösterebilmek.
- Ana kavram: N-gram ve bağlam.
- Görsel mekanizma: Üç perde üç bakış biçimidir; tepelerin yüksekliği sözcüğün payıdır.
- Formül: `P(b\mid a)=\frac{n(a,b)}{n(a)}` · semboller: `a` önceki sözcük: “çok”; `b` aday sözcük; `n(a,b)` ikisinin yan yana sayısı; `n(a)` “çok”un toplam sayısı: 200
- Günlük örnek: Lafa ortasından giren biri son sözcüğü duyar ve yanlış cevap verir.
- Benzetmenin sınırı: O kişi “neden bahsediyorsunuz?” diye sorabilir. Sayaç sormaz; elindeki son sözcükle karar verir.
- Bilimsel sınır: Sayımlar bu ders için yazılmış 326 kurgu cümleden gelir; hava istatistiği değildir.
- Çıkarım: Bağlam değişince en olası cevap da değişir.
- Kaynak: kaynak/training-audit.json. · [Shannon, 1948](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

## 43. Her sözcüğün bir adresi var
- Öğrenme hedefi: Bir tokenın sayı listesiyle temsil edildiğini ve yakınlığın ne anlama geldiğini açıklayabilmek.
- Ana kavram: Gömme vektörü ve temsil uzayı.
- Görsel mekanizma: Küreler sözcüklerin üç ana eksendeki yeridir; zemindeki kabarıklık o bölgedeki yoğunluktur.
- Formül: `e_i=E[t_i]\in\mathbb{R}^{16}` · semboller: `t_i` i. tokenın numarası; `E` sözcük tablosu, 26 × 16; `e_i` o sözcüğün 16 sayılık listesi; `\mathbb{R}^{16}` 16 gerçek sayıdan oluşan uzay; `\in` “içindedir”
- Günlük örnek: Pazarda tezgâhların yeri gibi: birbirine benzer mal satanlar yan yana durur.
- Benzetmenin sınırı: Pazarda yerleri yönetim belirler ve anlamı bellidir. Buradaki 16 yönün tek tek adı yoktur.
- Bilimsel sınır: 16 boyut üçe indirilmiştir; görünen yerleşim toplam farkın %51 kadarını taşır. Büyük modeller binlerce boyut kullanır ve çok daha zengin yakınlıklar öğrenir.
- Çıkarım: Benzer kullanılan sözcükler, sayılar uzayında birbirine yaklaşır.
- Kaynak: Tablo E, eğitilmiş gerçek değerler. · [Mikolov vd., 2013](https://arxiv.org/abs/1301.3781)

## 44. Yakınlık, aradaki açıdır
- Öğrenme hedefi: İki sözcük vektörünün yakınlığını aradaki açıyla ölçebilmek.
- Ana kavram: Kosinüs benzerliği.
- Görsel mekanizma: Yükseklik, iki yönün kosinüs benzerliğidir.
- Formül: `\cos\theta=\frac{a\cdot b}{\lVert a\rVert\,\lVert b\rVert}=\frac{\sum_i a_ib_i}{\sqrt{\sum_i a_i^2}\sqrt{\sum_i b_i^2}}` · semboller: `a,b` iki sözcüğün ya da belgenin sayıları; `a\cdot b` karşılıklı çarpımların toplamı; `\lVert a\rVert` vektörün uzunluğu; `\theta` aradaki açı
- Günlük örnek: Aynı yöne yürüyen iki kişi, biri hızlı biri yavaş olsa da aynı yolun yolcusudur.
- Benzetmenin sınırı: Yürüyenler iki boyutta yürür. Sözcükler yüzlerce, binlerce boyutta yön taşır.
- Bilimsel sınır: İki boyutlu gösterim. Benzer açı, her zaman aynı anlam demek değildir.
- Çıkarım: Anlam yakınlığı, sayılar dünyasında küçük bir açıdır.
- Kaynak: src/ileri-hesap.ts. · [Mikolov vd., 2013](https://arxiv.org/abs/1301.3781)

## 45. Sıranın da bir imzası var
- Öğrenme hedefi: Bir modele sözcük sırasının neden ayrıca bildirildiğini açıklayabilmek.
- Ana kavram: Konum kodlaması.
- Görsel mekanizma: Her satır bir sıra numarası, her sütun başka hızda salınan bir dalga. 80 × 64 değer tek bir dalgalı örtü olur.
- Formül: `PE_{p,2i}=\sin\!\left(\frac{p}{10000^{2i/d}}\right)` · semboller: `p` sözcüğün sırası; `i` dalga çiftinin numarası; `d` imzanın uzunluğu: 64; `10000` en yavaş dalganın ölçüsü; `PE` eklenen değer: −1 ile 1 arası
- Günlük örnek: Saatte akrep, yelkovan ve saniye birlikte her anı ayırt eder.
- Benzetmenin sınırı: Saat on ikide başa döner. Bu imzalar çok uzun metinde birbirine yaklaşır.
- Bilimsel sınır: 2017 tarihli özgün yöntem gösterildi. Yeni modellerin çoğu dönen konum kodlaması kullanır.
- Çıkarım: Sözcüklerin sırası da veridir.
- Kaynak: src/yeni-hesap.ts. · [Vaswani vd., 2017](https://arxiv.org/abs/1706.03762)

## 46. İmza, uzaklığı da söyler
- Öğrenme hedefi: Konum imzalarının çarpımının yalnız uzaklığa bağlı olduğunu gösterebilmek.
- Ana kavram: Konum benzerliği.
- Görsel mekanizma: Yükseklik iki imzanın iç çarpımıdır, d/2 değerine bölünmüştür.
- Formül: `PE_p\cdot PE_{p+k}=\sum_{i=0}^{d/2-1}\cos\!\big(k\,\omega_i\big),\qquad \omega_i=10000^{-2i/d}` · semboller: `p` sıra; `k` iki sıra arasındaki uzaklık; `\omega_i` i. dalganın hızı; `d` imza uzunluğu: 64
- Günlük örnek: Aynı sokaktaki kapı numaraları gibi: 12 ile 14’ün yakın olduğunu haritasız bilirsiniz.
- Benzetmenin sınırı: Kapı numarası tek sayıdır. Burada uzaklık 64 sayının birlikte değişmesinden okunur.
- Bilimsel sınır: Özgün Transformer’ın sinüslü imzası. Kendi modelimiz konumu eğitimle öğrenir.
- Çıkarım: Model, “kaç sözcük önce” bilgisini çarpımla okuyabilir.
- Kaynak: src/ileri-hesap.ts. · [Vaswani vd., 2017](https://arxiv.org/abs/1706.03762)

## 47. Matris çarpımı: bir hücre nasıl oluşur?
- Öğrenme hedefi: Bir satır ile bir sütunun çarpılıp toplanarak tek sayı verdiğini gösterebilmek.
- Ana kavram: Matris çarpımı.
- Görsel mekanizma: Kabarıklık sayının büyüklüğü, renk işaretidir: bakır artı, mavi eksi.
- Formül: `Q_{ij}=\sum_{k=1}^{16}U_{ik}\,W_{kj}` · semboller: `U` girdi tablosu, 4 × 16; `W` ağırlık tablosu, 16 × 16; `Q` sonuç, 4 × 16; `i` satır: hangi sözcük (4); `j` sütun: hangi bileşen (3); `k` toplarken gezen sıra, 1–16
- Günlük örnek: Market fişi: her satırda miktar ile fiyat çarpılır, altta tek bir toplam kalır.
- Benzetmenin sınırı: Fişteki satırların adı bellidir. Matristeki on altı çarpımın tek tek anlamı yoktur.
- Bilimsel sınır: Değerler küçük modelin birinci bloğundan alınmıştır. Yükseklik büyüklüğü, renk işareti gösterir.
- Çıkarım: Yapay zekânın ağır işi, milyarlarca küçük “çarp ve topla”dır.
- Kaynak: b0.q ağırlıkları ve gerçek ara değerler.

## 48. Dikkat: kimi dinlemeli?
- Öğrenme hedefi: Sorgu, anahtar ve değer rollerini ayırıp dikkat paylarını okuyabilmek.
- Ana kavram: Ölçekli iç çarpım dikkati.
- Görsel mekanizma: Yayın kalınlığı gerçek dikkat payıdır; akan boncuklar payı kadar değer taşır.
- Formül: `a_j=\mathrm{softmax}\!\Big(\tfrac{q\cdot k_j}{\sqrt{8}}\Big),\;\; z=\sum_{j}a_j v_j` · semboller: `q` “çok”un sorgusu, 8 sayı; `k_j` j. sözcüğün anahtarı, 8 sayı; `v_j` j. sözcüğün değeri, 8 sayı; `a_j` j’ye verilen pay; `\sqrt{8}` skoru dengeleyen bölen, √dₖ; `\mathrm{softmax}` skorları toplamı 1 olan paylara çevirir; `z` karışım: yeni bilgi
- Günlük örnek: Bir kararı verirken herkesi dinlersiniz ama annenizin sözü daha ağır basar.
- Benzetmenin sınırı: Siz kimi neden dinlediğinizi bilirsiniz. Modelde pay yalnızca bir çarpımın sonucudur; gerekçe sayılmaz.
- Bilimsel sınır: Birinci bloğun birinci başlığı. Aynı anda birkaç başlık çalışır ve her biri farklı paylar verir. Dikkat haritası, cevabın tam açıklaması değildir.
- Çıkarım: Dikkat, geçmişten bilgi toplama işlemidir; anlama değildir.
- Kaynak: Gerçek dikkat satırı. · [Vaswani vd., 2017](https://arxiv.org/abs/1706.03762) · [Jain ve Wallace, 2019](https://arxiv.org/abs/1902.10186)

## 49. Aynı cümleye dört ayrı bakış
- Öğrenme hedefi: Birden çok dikkat başlığının neden kullanıldığını gerçek ağırlıklarla gösterebilmek.
- Ana kavram: Çok başlıklı dikkat.
- Görsel mekanizma: Dört öbek dört başlıktır; yayın kalınlığı “çok” sözcüğünün o sözcüğe verdiği paydır.
- Günlük örnek: Aynı evi gezen dört kişi: biri tavana bakar, biri tesisata, biri manzaraya, biri fiyata.
- Benzetmenin sınırı: Onlara neye baktıklarını sorabilirsiniz. Başlığın neye “baktığını” biz sonradan yorumlarız; yorum yanlış olabilir.
- Bilimsel sınır: Dört başlıklı öğretim modeli. Büyük modellerde yüzlerce başlık bulunur ve çoğunun görevi açık değildir.
- Çıkarım: Tek bakış kaçırır; birkaç bakış birlikte görür.
- Kaynak: src/data/tiny-model.json. · [Clark vd., 2019](https://arxiv.org/abs/1906.04341)

## 50. Uzun metin neden pahalıdır?
- Öğrenme hedefi: Metin uzadıkça dikkat hesabının karesel büyüdüğünü hesaplayabilmek.
- Ana kavram: Karesel maliyet.
- Görsel mekanizma: Yükseklik, uzunluğun karesiyle büyüyen hücre sayısıdır.
- Formül: `\text{hücre}=h\,\ell\,n^2,\qquad \frac{(2n)^2}{n^2}=4` · semboller: `n` metindeki parça sayısı; `h` başlık sayısı; `\ell` kat sayısı; `n^2` bakış çifti
- Günlük örnek: Bir toplantıda herkes herkesle tokalaşırsa kişi iki katına çıkınca tokalaşma dört katına çıkar.
- Benzetmenin sınırı: Tokalaşma bir kez olur. Model bunu her katta ve her başlıkta yineler.
- Bilimsel sınır: Önbellek ve seyrek dikkat gibi yöntemler maliyeti azaltır; temel ilişki budur.
- Çıkarım: Kısa bağlam yalnız ucuz değil, çoğu zaman daha iyidir.
- Kaynak: src/ileri-hesap.ts. · [Vaswani vd., 2017](https://arxiv.org/abs/1706.03762)

## 51. Transformer bloğu: ana yol ve iki sapak
- Öğrenme hedefi: Artık bağlantının bilgiyi koruyup üstüne eklediğini açıklayabilmek.
- Ana kavram: Artık bağlantı, normalizasyon ve iki alt adım.
- Görsel mekanizma: Taşlar dört şeritte sürekli akar. Bir bölümü sapaklara girip hesaplanır ve ana yola geri eklenir.
- Formül: `\begin{gathered}r=x+\mathrm{Att}(\mathrm{LN}(x))\\ h=r+\mathrm{FFN}(\mathrm{LN}(r))\end{gathered}` · semboller: `x` bloğa gelen sayılar; `\mathrm{LN}` normalizasyon: ortalama 0, yayılım 1; `\mathrm{Att}` dikkat; `\mathrm{FFN}` ileri besleme; `r` dikkat eklendikten sonra; `h` bloğun çıktısı
- Günlük örnek: Bir dosyanın kenarına not düşmek gibi: asıl metin durur, her inceleyen yanına bir ekleme yapar.
- Benzetmenin sınırı: Kenar notu ayrı durur. Burada ek, asıl sayıların üstüne toplanır; sonradan ayrılamaz.
- Bilimsel sınır: Akış şemasıdır; taş sayısı ölçülmüş bir büyüklük göstermez. Bloğun gerçek değerleri “Kara kutu” sahnesinde.
- Çıkarım: Blok eskiyi silmez, üstüne ekler. Derin ağların çalışmasını bu sağlar.
- Kaynak: Ön normalizasyonlu çözücü blok. · [He vd., 2015](https://arxiv.org/abs/1512.03385) · [Ba vd., 2016](https://arxiv.org/abs/1607.06450)

## 52. Kara kutuyu açalım
- Öğrenme hedefi: Bir dil modelinde dikkat, ileri besleme ve olasılık adımlarını sırasıyla anlatabilmek.
- Ana kavram: Dikkat sözcükler arasında bilgi taşır, ileri besleme her sözcüğü kendi içinde işler.
- Görsel mekanizma: 5.338 taşlık kutu açılır; içeride dört sözcüğün gerçek ara değerleri görünür.
- Formül: `x_t=E_{\mathrm{kimlik}(t)}+P_t` · semboller: `x_t` t. sözcüğün vektörü, 16 sayı; `E` sözcük tablosu, 26 × 16; `P` sıra tablosu, 8 × 16; `t` sözcüğün cümledeki sırası; `\mathrm{kimlik}(t)` sözcüğün sözlükteki numarası
- Formül: `\begin{gathered}A=\mathrm{softmax}\!\Big(\frac{QK^{\top}}{\sqrt{d_k}}+M\Big)\\ Z=AV\end{gathered}` · semboller: `Q` aranan bilgi, 4 × 8; `K` sunulan etiket, 4 × 8; `V` taşınan içerik, 4 × 8; `K^{\top}` K’nin satır ve sütunu yer değişmiş hâli; `d_k` bir satırın uzunluğu, 8; `M` maske: gelecek sözcüklere −∞; `A_{ij}` i’nin j’ye verdiği pay; satır toplamı 1; `Z` taşınan bilgi, 4 × 8
- Formül: `\mathrm{FFN}(u)=W_2\,\mathrm{GELU}(W_1u+c_1)+c_2` · semboller: `u` sözcüğün ara vektörü, 16 sayı; `W_1` 16’dan 32’ye açan ağırlıklar; `W_2` 32’den 16’ya toplayan ağırlıklar; `c_1,c_2` kaydırma terimleri; `\mathrm{GELU}` aktivasyon: küçük ve eksi değerleri bastırır
- Formül: `p_k=\frac{e^{s_k}}{\sum_{j=1}^{26}e^{s_j}}` · semboller: `s_k` k. parçanın ham skoru (logit); `p_k` k. parçanın olasılığı; `j` sözlükteki 26 parçayı gezen sayaç; `e` sabit sayı, yaklaşık 2,718
- Günlük örnek: Mutfağı camlı bir lokanta gibi. Doğrama, pişirme ve servisi sırasıyla izleyebilirsiniz.
- Benzetmenin sınırı: Her hareketi görmek, aşçının tarifi neden seçtiğini söylemez. Dikkat payları da gerekçe değildir.
- Bilimsel sınır: İki başlıklı, iki bloklu öğretim modelidir. Ticari modellerin iç değerlerini göstermez. Normalizasyon adımları hesapta var, sahnede çizilmemiştir.
- Çıkarım: Kutunun içini görmek mümkün. Neden böyle karar verdiğini kanıtlamak ayrı bir iştir.
- Kaynak: Genesis Tiny Decoder, “bugün hava çok” girdisinin gerçek ara değerleri. · [Vaswani vd., 2017](https://arxiv.org/abs/1706.03762) · [Jain ve Wallace, 2019](https://arxiv.org/abs/1902.10186)

## 53. Kararın ham puanı
- Öğrenme hedefi: Bir ham skorun küçük katkıların toplamı olduğunu gösterebilmek.
- Ana kavram: Ham puan (logit).
- Görsel mekanizma: İki sırt iki adayın biriken puanıdır; soldan sağa on altı katkı eklenir.
- Formül: `s=\sum_{k=1}^{16}h_k U_k+c` · semboller: `s` ham puan (logit); `h_k` son temsilin k. sayısı; `U_k` sözcüğe ait k. ağırlık; `c` sözcüğün kaydırması; `k` katkının sırası
- Günlük örnek: Bir yarışmada jüri puanları toplanır; toplam puan, kazanma ihtimali değildir.
- Benzetmenin sınırı: Jüri üyesi neye puan verdiğini söyler. Buradaki on altı katkının adı yoktur.
- Bilimsel sınır: Kurgu cümlelerle eğitilmiş modelin gerçek değerleri. Yüksek puan, cümlenin doğru olduğunu göstermez.
- Çıkarım: Model önce puanlar, sonra puanı olasılığa çevirir.
- Kaynak: src/data/karar.mjs.

## 54. Puan nasıl paya dönüşür?
- Öğrenme hedefi: Puan farkının olasılık farkına nasıl dönüştüğünü hesaplayabilmek.
- Ana kavram: Softmax yüzeyi.
- Görsel mekanizma: Yüzey, iki adaylı softmax işlevinin kendisidir.
- Formül: `p_1=\frac{e^{s_1}}{e^{s_1}+e^{s_2}}=\sigma(s_1-s_2)` · semboller: `s_1,s_2` iki adayın ham puanı; `p_1` birinci adayın payı; `\sigma` S biçimli eğri; `e` sabit sayı, yaklaşık 2,718
- Günlük örnek: Seçimde önemli olan oyların toplamı değil, adaylar arasındaki farktır.
- Benzetmenin sınırı: Seçimde oy sayılır, pay orantılıdır. Softmax farkı üstel olarak büyütür.
- Bilimsel sınır: İki aday gösterildi; modelde bütün sözlük aynı anda yarışır.
- Çıkarım: Küçük bir puan farkı, büyük bir olasılık farkına dönüşebilir.
- Kaynak: src/ileri-hesap.ts. · [Goodfellow vd., 6. bölüm](https://www.deeplearningbook.org/contents/mlp.html)

## 55. En olası olan mı, çekilişte çıkan mı?
- Öğrenme hedefi: Olasılık dağılımı ile seçim yöntemini ayırabilmek; sıcaklığın etkisini söyleyebilmek.
- Ana kavram: Sıcaklık, top-k ve top-p ile örnekleme.
- Görsel mekanizma: Tepeler adayların payı, top çekilişte seçilen adaydır. Aynı rastgele sayı (0,66) hep kullanılır.
- Formül: `p_k=\frac{e^{s_k/T}}{\sum_j e^{s_j/T}}` · semboller: `p_k` k. parçanın olasılığı; `s_k` ham puanı; `T` sıcaklık: 1 olağan; küçük keskin, büyük yaygın; `j` bütün parçaları gezen sıra; `e` sabit sayı, yaklaşık 2,718
- Günlük örnek: Dondurmacıda çoğu gün sade alırsınız. Keyfiniz yerindeyse hiç denemediğinize uzanırsınız.
- Benzetmenin sınırı: Sizin keyfiniz vardır. Modelde yalnızca bir sayı ve bir rastgele çekiliş vardır.
- Bilimsel sınır: İğnenin yeri gösterim için sabitlenmiştir. Aynı soruya farklı cevaplar almanızın bir nedeni bu çekiliştir. Düşük sıcaklık doğruluk garantisi değildir.
- Çıkarım: Model olasılık verir; hangisinin seçileceğini ayarlar belirler.
- Kaynak: Gerçek çıktı dağılımı. · [Holtzman vd., 2019](https://arxiv.org/abs/1904.09751)

## 56. Zayıf adayları masadan kaldırmak
- Öğrenme hedefi: Olasılık eşiğiyle aday listesini kısaltıp kalan payları yeniden bölüştürebilmek.
- Ana kavram: Çekirdek örnekleme.
- Görsel mekanizma: Basamaklar birikimli olasılıktır; çizgi eşiktir.
- Formül: `S_\tau=\min\Big\{S:\sum_{i\in S}p_i\ge\tau\Big\},\qquad p'_i=\frac{p_i}{\sum_{j\in S}p_j}` · semboller: `p_i` i. adayın olasılığı; `\tau` eşik: 0,80; `S` kalan adaylar; `p'_i` yeniden paylaştırılmış olasılık
- Günlük örnek: Mülakata her başvuranı değil, kısa listeyi çağırırsınız.
- Benzetmenin sınırı: Kısa listeyi insan yapar ve gerekçesi vardır. Burada tek ölçüt olasılık toplamıdır.
- Bilimsel sınır: Eşik değeri hizmete göre değişir; çoğu sohbet uygulaması bunu göstermez.
- Çıkarım: Çeşitlilik ile saçmalık arasındaki sınırı bir eşik çizer.
- Kaynak: src/ileri-hesap.ts. · [Holtzman vd., 2019](https://arxiv.org/abs/1904.09751)

## 57. Model kaç seçenek arasında kaldı?
- Öğrenme hedefi: Modelin kararsızlığını etkin seçenek sayısı olarak okuyabilmek.
- Ana kavram: Şaşkınlık (perplexity).
- Görsel mekanizma: Eğri, belirsizlik arttıkça etkin seçenek sayısının üstel büyümesidir; top modelin gerçek yeridir.
- Formül: `\mathrm{PP}=2^{H(p)}=\prod_i p_i^{-p_i}` · semboller: `\mathrm{PP}` etkin seçenek sayısı; `H(p)` entropi (bit); `p_i` i. parçanın olasılığı; `\prod` çarpım
- Günlük örnek: “İki yol arasında kaldım” derken zihninizdeki belirsizliği tam da böyle anlatırsınız.
- Benzetmenin sınırı: İnsan kararsızlığını hisseder. Model için bu yalnız dağılımın bir özelliğidir.
- Bilimsel sınır: Düşük şaşkınlık doğruluk demek değildir; model yanlış bir şeyden de emin olabilir.
- Çıkarım: Dil modelleri bu sayıyı küçültmek için eğitilir.
- Kaynak: src/ileri-hesap.ts. · [Shannon, 1948](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

## 58. Cümle, her seferinde bir parça
- Öğrenme hedefi: Üretimin her parçadan sonra baştan hesaplandığını anlatabilmek.
- Ana kavram: Otoregresif üretim.
- Görsel mekanizma: Boncuklar cümledeki parçalardır. Halka hepsinin üzerinden geçer, sona yeni bir boncuk eklenir.
- Formül: `t_{k+1}\sim P(\,\cdot\mid t_1,\dots,t_k)` · semboller: `t_{k+1}` sıradaki parça; `P` modelin verdiği olasılık; `t_1,\dots,t_k` şimdiye kadarki bütün parçalar; `\mid` “şunlar verilmişken”; `\sim` “buradan seçilir”
- Günlük örnek: Sırayla birer cümle ekleyerek hikâye anlatma oyunu gibi: her ekleme, sonrakinin yönünü değiştirir.
- Benzetmenin sınırı: Oyunda aklınızda bir son vardır. Bu modelde yoktur; yalnızca sıradaki parça hesaplanır.
- Bilimsel sınır: Üç turda da en olası parça seçilmiştir. Büyük modeller ara “düşünme” metni üretebilir; o metin de parça parça üretilir.
- Çıkarım: Erken bir yanlış seçim, sonraki her parçayı etkiler.
- Kaynak: Gerçek üretim izi.

## 59. Beş cevap, bir oy
- Öğrenme hedefi: Aynı soruyu birkaç kez sormanın ne zaman işe yaradığını hesaplayabilmek.
- Ana kavram: Öz tutarlılık.
- Görsel mekanizma: Yatay eksen tek cevabın başarısı, derinlik deneme sayısı, yükseklik çoğunluğun başarısıdır.
- Formül: `P=\sum_{k>n/2}\binom{n}{k}p^k(1-p)^{n-k}` · semboller: `n` kaç kez sorduk; `k` kaç cevap doğru; `p` tek cevabın doğruluğu: 0,70; `P` çoğunluğun doğruluğu
- Günlük örnek: Yolu üç ayrı esnafa sorarsınız; ikisi aynı yeri gösterirse oraya gidersiniz.
- Benzetmenin sınırı: Esnaflar şehri ayrı ayrı bilir. Aynı modele beş kez sormak, aynı kişiye beş kez sormaya benzer.
- Bilimsel sınır: Bağımsızlık varsayıldı; gerçekte kazanç daha küçüktür. Her soru ayrıca para ve süre ister.
- Çıkarım: Tekrar sormak yardım eder, kaynağa bakmanın yerini tutmaz.
- Kaynak: src/yeni-hesap.ts. · [Wang vd., 2022](https://arxiv.org/abs/2203.11171)

## 60. Aynı sözcük, iki ayrı yol
- Öğrenme hedefi: Bağlamın bir sözcüğün iç temsilini değiştirdiğini gösterebilmek.
- Ana kavram: Bağlama bağlı temsil.
- Görsel mekanizma: “çok” sözcüğünün dört aşamadaki konumu iki cümle için çizilir. Yollar aynı noktadan çıkıp ayrılır.
- Formül: `d=\sqrt{\sum_{k=1}^{16}(h_k-h'_k)^2}` · semboller: `d` iki temsilin uzaklığı; `h_k` “bugün” cümlesindeki k. sayı; `h'_k` “yarın” cümlesindeki k. sayı; `k` bileşen sırası, 1–16
- Günlük örnek: “Yüz” sözcüğü gibi: “yüz lira” derseniz para, “yüzünü yıka” derseniz surat. Yanındaki söz değiştirir.
- Benzetmenin sınırı: Siz anlamı kavrarsınız. Model yalnızca sayıları kaydırır; kaydırmanın adı yoktur.
- Bilimsel sınır: 16 boyutun iki ana yöne izdüşümü; bu iki yön farkın %77 kadarını taşır. Uzaklık ise 16 boyutun tamamında ölçülmüştür.
- Çıkarım: Sözcüğün içerideki karşılığı sabit değildir; cümleyle birlikte değişir.
- Kaynak: src/data/mudahale.mjs. · [Peters vd., 2018](https://arxiv.org/abs/1802.05365)

## 61. Kara kutuyu deneyle sınamak
- Öğrenme hedefi: Tek şeyi değiştirip sonucu ölçmenin, dikkat haritasına bakmaktan neden güçlü olduğunu söyleyebilmek.
- Ana kavram: Karşı-olgusal girdi, çıkarma ve ara durum nakli.
- Görsel mekanizma: 1 taş 0,01 puan. İki çubuk, iki sözcüğün gerçek puanı kadar uzar; kısa çubuğu aşan taşlar farkın kendisidir. Her deney tek bir parçayı değiştirir.
- Formül: `\Delta=s_{\text{soğuk}}-s_{\text{sıcak}}` · semboller: `\Delta` iki çubuk arasındaki puan farkı; `s_{\text{soğuk}}` “soğuk”un ham puanı; `s_{\text{sıcak}}` “sıcak”ın ham puanı; `\Delta>0` “soğuk” önde
- Günlük örnek: Evde sigorta attığında cihazları teker teker çekersiniz. Sorunun kaynağını bakarak değil, deneyerek bulursunuz.
- Benzetmenin sınırı: Evde sorumlu cihaz genellikle tektir. Modelde bir işi birçok parça birlikte yapar.
- Bilimsel sınır: Küçük bir modelde dört ölçüm. Tek müdahale genel bir kural kanıtlamaz; büyük modellerde sonuç farklı olabilir.
- Çıkarım: Neden sorusunun cevabı bakmakla değil, değiştirip ölçmekle bulunur.
- Kaynak: src/data/mudahale.mjs. · [Wiegreffe ve Pinter, 2019](https://arxiv.org/abs/1908.04626) · [Meng vd., 2022](https://arxiv.org/abs/2202.05262)

## 62. Aynı hesabı iki kez yapmamak
- Öğrenme hedefi: Önbelleğin hesabı azaltıp belleği büyüttüğünü açıklayabilmek.
- Ana kavram: Anahtar-değer önbelleği.
- Görsel mekanizma: Yükselen her kare o adımda hesaplanan bir parçadır. Solda baştan, sağda saklayarak.
- Formül: `M=2\cdot N\cdot t\cdot d\cdot 4\ \text{bayt}` · semboller: `M` önbelleğin yeri; `2` anahtar ve değer; `N` blok sayısı, 2; `t` parça sayısı; `d` vektör uzunluğu, 16; `4` sayı başına bayt; `t=7` M = 1.792 bayt
- Günlük örnek: Uzun bir hesabı her satırda baştan toplamazsınız; ara toplamı kenara yazarsınız.
- Benzetmenin sınırı: Ara toplam tek sayıdır. Önbellek ise her parça için ayrı satır tutar ve konuşma bitince silinir.
- Bilimsel sınır: Küçük modelde önbellekli ve önbelleksiz sonuç birebir karşılaştırıldı. Bu, kalıcı hafıza değildir.
- Çıkarım: Uzun konuşma yalnızca yavaşlamaz; giderek daha çok bellek ister.
- Kaynak: src/data/modern.mjs. · [Pope vd., 2022](https://arxiv.org/abs/2211.05102)

## 63. Herkes değil, gereken iki uzman
- Öğrenme hedefi: Uzman karışımında neden bütün parametrelerin çalışmadığını açıklayabilmek.
- Ana kavram: Yönlendirme ve seyrek hesap.
- Görsel mekanizma: Yönlendirici dört bölüme puan verir. Yalnızca en yüksek iki küre canlanır ve hesap yapar.
- Formül: `y=\sum_{i\in S}g_i\,E_i(x)` · semboller: `x` girdi; `E_i` i. uzman; `g_i` seçilen uzmanın payı; `S` çalışan uzmanlar: ilk iki; `y` çıktı
- Günlük örnek: Hastane danışması gibi: herkes her doktora gitmez, sizi iki polikliniğe yönlendirirler.
- Benzetmenin sınırı: Polikliniğin adı bellidir. Uzman blokların konusu önceden belirlenmez; eğitimde kendiliğinden oluşur.
- Bilimsel sınır: Sabit ağırlıklı küçük bir gösterim; hesap gerçektir. Kullanılmayan uzmanlar da bellekte yer tutar.
- Çıkarım: Modelin büyüklüğü başka, bir soruda çalışan bölümü başkadır.
- Kaynak: src/data/modern.mjs. · [Fedus vd., 2021](https://arxiv.org/abs/2101.03961)

## 64. Sayıları yuvarlayıp küçültmek
- Öğrenme hedefi: Daha az bitin belleği azaltıp hatayı artırdığını sayılarla gösterebilmek.
- Ana kavram: Nicemleme (quantization).
- Görsel mekanizma: Modelin 5.338 ağırlığı küçükten büyüğe dizilir. Eğri, 4 bitte 15 basamaklı bir merdivene dönüşür.
- Formül: `\hat w=\Delta\cdot\mathrm{yuvarla}\!\Big(\frac{w}{\Delta}\Big)` · semboller: `w` asıl ağırlık; `\hat w` yuvarlanmış ağırlık; `\Delta` basamak yüksekliği; 4 bitte 0,236; `\mathrm{yuvarla}` en yakın tam sayı
- Günlük örnek: Boyunuzu “1,7324 metre” diye söylemezsiniz; “1,73” yeter.
- Benzetmenin sınırı: Boyda tek yuvarlama yaparsınız. Modelde binlerce küçük yuvarlama üst üste biner; bazı cevaplar değişebilir.
- Bilimsel sınır: Tek ölçekli basit bir yöntem, gerçek ağırlıklarla. Ürünlerde kullanılan yöntemler daha gelişmiştir.
- Çıkarım: Bir modelin dizüstü bilgisayara sığması çoğu zaman bu yuvarlama sayesindedir.
- Kaynak: src/data/modern.mjs. · [Jacob vd., 2017](https://arxiv.org/abs/1712.05877)

## 65. Önce belgeyi bulmak, sonra cevaplamak
- Öğrenme hedefi: Belge getirmenin cevabı kaynağa bağladığını ve sınırını söyleyebilmek.
- Ana kavram: Getirme destekli üretim.
- Görsel mekanizma: Dört belge levhası, soruya benzerlikleri kadar yükselir. Eşiği geçen yoksa cevap verilmez.
- Formül: `\cos(q,d)=\frac{q\cdot d}{\lVert q\rVert\,\lVert d\rVert}` · semboller: `q` sorunun sayı listesi; `d` belgenin sayı listesi; `q\cdot d` karşılıklı çarpım toplamı; `\lVert\cdot\rVert` listenin uzunluğu; `\cos` benzerlik: 0 ilgisiz, 1 aynı yön
- Günlük örnek: İyi bir kütüphaneci ezberden konuşmaz; rafa gider, sayfayı açar, parmağıyla gösterir.
- Benzetmenin sınırı: Kütüphaneci kitabın yanlış olabileceğini fark eder. Sistem getirdiği belgeyi sorgulamaz; belge yanlışsa cevap da yanlış olur.
- Bilimsel sınır: Dört kurgu belge, sözcük ağırlığına dayalı gerçek benzerlik hesabı. Eşik 0,38 öğretim için seçilmiştir.
- Çıkarım: Kaynak gösteren cevap iyidir; kaynağı açıp bakmak yine size düşer.
- Kaynak: src/data/modern.mjs. · [Lewis vd., 2020](https://arxiv.org/abs/2005.11401)

## 66. Resim de sayıya dönüşür
- Öğrenme hedefi: Görselin parçalara bölünüp metinle aynı biçimde işlendiğini açıklayabilmek.
- Ana kavram: Çok kipli temsil.
- Görsel mekanizma: Solda resmin kendisi, sağda aynı resmin ve iki sözcüğün dörder sayısı.
- Formül: `v_p=x_p W` · semboller: `x_p` p. parçanın 16 karesi; `W` ağırlıklar, 16 × 4; `v_p` parçanın 4 sayılık listesi; `p` parçanın sırası, 1–4
- Günlük örnek: Yapboz gibi: resmi önce parçalara ayırır, her parçaya bakıp nereye ait olduğunu düşünürsünüz.
- Benzetmenin sınırı: Siz parçada göz ya da ağaç görürsünüz. Modelde yalnızca sayılar vardır.
- Bilimsel sınır: Ağırlıkları seçilmiş küçük bir gösterim. Gerçek modellerin mimarileri birbirinden farklıdır. Fotoğraftaki yazı ve kişiler de veridir; yüklemeden önce düşünün.
- Çıkarım: Metin, resim, ses: hepsi önce sayı listesine çevrilir.
- Kaynak: src/data/modern.mjs. · [Dosovitskiy vd., 2020](https://arxiv.org/abs/2010.11929)

## 67. Resmi bilerek bozmak
- Öğrenme hedefi: Bir görüntünün adım adım gürültüye nasıl karıştığını izleyip açıklayabilmek.
- Ana kavram: İleri difüzyon.
- Görsel mekanizma: Derinlik adım, yükseklik o adımda verinin olasılık yoğunluğudur.
- Formül: `x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\varepsilon,\qquad \varepsilon\sim\mathcal N(0,I)` · semboller: `x_0` temiz veri; `x_t` t adım bozulmuş veri; `\bar\alpha_t` kalan sinyalin payı; `\varepsilon` çan eğrisinden gürültü
- Günlük örnek: Kumdan kaleyi rüzgâr düzler. Filmi tersine sarmak, kaleyi yeniden kurmaktır.
- Benzetmenin sınırı: Rüzgârın izini kimse saklamaz. Model, tersine gidişi çok sayıda örnekten öğrenir.
- Bilimsel sınır: Tek boyutlu bir örnek; takvim 1.000 adımlı doğrusal takvimdir.
- Çıkarım: Üretmek, bozulmayı adım adım geri almaktır.
- Kaynak: src/ileri-hesap.ts. · [Ho vd., 2020](https://arxiv.org/abs/2006.11239)

## 68. Gürültüden görüntüye
- Öğrenme hedefi: Görüntü üretiminin gürültüyü adım adım azaltma olduğunu anlatabilmek.
- Ana kavram: Difüzyon ile üretim.
- Görsel mekanizma: 12 × 12 karelik gürültü altı adımda bir şekle dönüşür. Her karenin yüksekliği hesaplanan değeridir.
- Formül: `x_{t-1}=A_t\,z+B_t\,x_t+\sigma_t\,\varepsilon` · semboller: `x_t` t. adımdaki görüntü; `z` o adımda tahmin edilen temiz şekil; `A_t,\;B_t` adımın karışım oranları; `\sigma_t` eklenen küçük rastlantı miktarı; `\varepsilon` rastgele sayı; `t` adım: 6’dan 1’e
- Günlük örnek: Buğulu bir camı yavaş yavaş silerken önce lekeler, sonra manzara seçilir.
- Benzetmenin sınırı: Camın ardında gerçek bir manzara vardır. Burada ardında bir şey yoktur; şekil o anda uydurulur.
- Bilimsel sınır: Üç şekilli küçük, tam çözümlü bir model. Büyük sistemler sinir ağı kullanır. Üretilen görüntü, olmuş bir olayın kanıtı değildir.
- Çıkarım: Yapay görüntü bir kayıt değil, bir üretimdir.
- Kaynak: src/data/modern.mjs, tohum 261226. · [Ho vd., 2020](https://arxiv.org/abs/2006.11239)

## 69. Modelin çalışma masası
- Öğrenme hedefi: Bağlam, kota, özetleme ve kalıcı hafızayı birbirinden ayırabilmek.
- Ana kavram: Bağlam penceresi.
- Görsel mekanizma: Metin soldan sağa akar; yalnız yükselen bölüm modelin gördüğüdür.
- Günlük örnek: Mutfak tezgâhı gibi: yeni malzeme koymak için öndekini kaldırırsınız.
- Benzetmenin sınırı: Kaldırdığınız malzeme dolapta durur. Pencereden çıkan metni model hiç bilmez; ayrı bir hafıza özelliği yoksa geri gelmez.
- Bilimsel sınır: Bölüm uzunlukları temsilîdir. Bağlam dolması ile kullanım kotasının bitmesi ayrı şeylerdir: yeni sohbet masayı boşaltır, kotayı sıfırlamaz.
- Çıkarım: Model unutmaz; masada olmayanı hiç görmez.
- Kaynak: Sağlayıcı yardım sayfaları. · [OpenAI](https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens) · [Anthropic](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)

## 70. Akıcı ama yanlış
- Öğrenme hedefi: Akıcı bir cevabın her iddiasını kaynağıyla karşılaştırabilmek.
- Ana kavram: Halüsinasyon: dayanağı olmayan, kendinden emin iddia.
- Görsel mekanizma: Her açıklık bir iddiadır; belgede dayanağı olmayanın ayağı yoktur.
- Günlük örnek: Yol tarif eden biri çok emin konuşabilir. Yine de tabelaya bakarsınız.
- Benzetmenin sınırı: İnsan emin değilse sesinden anlaşılır. Modelin tonu, doğruyken de yanlışken de aynıdır.
- Bilimsel sınır: Kılavuz ve cevaplar kurgudur (ornek-dosyalar/kurgu_kilavuz.pdf). Kaynak istemek hatayı azaltır; kaynağın gerçekten açılıp okunması gerekir.
- Çıkarım: Akıcılık kanıt değildir. Kaynağı açın, satırı bulun, sonra güvenin.
- Kaynak: Kalai vd., 2025. · [Dil modelleri neden uydurur?](https://openai.com/index/why-language-models-hallucinate/)

## 71. Uzun işte küçük hata büyür
- Öğrenme hedefi: Çok adımlı bir işte toplam başarının nasıl düştüğünü hesaplayabilmek.
- Ana kavram: Hataların birikmesi.
- Görsel mekanizma: Yatay eksen adım sayısı, derinlik adım başına doğruluk, yükseklik hatasız bitirme olasılığıdır.
- Formül: `P=p^{\,n}` · semboller: `p` bir adımın doğruluğu: 0,95; `n` adım sayısı; `P` işin hatasız bitme olasılığı; `1-P` en az bir hata olma olasılığı
- Günlük örnek: Kulaktan kulağa oyununda her çocuk cümleyi az bozar; sondaki bambaşka bir şey söyler.
- Benzetmenin sınırı: Oyunda sonuç güldürür. Ödeme listesinde ara kontrol yoksa kimse gülmez.
- Bilimsel sınır: Adımlar bağımsız ve hatalar kalıcı varsayıldı. Kendi hatasını yakalayan bir sistemde düşüş yavaşlar.
- Çıkarım: Uzun işi bölün, her parçanın sonuna bir kontrol koyun.
- Kaynak: src/yeni-hesap.ts. · [Dziri vd., 2023](https://arxiv.org/abs/2305.18654)

## 72. Emin ses, doğru ses değildir
- Öğrenme hedefi: Bir modelin söylediği güven ile gerçek doğruluğu karşılaştırabilmek.
- Ana kavram: Kalibrasyon.
- Görsel mekanizma: Arkadaki yüzey söylenen güven, öndeki gerçekleşen doğruluktur; aradaki fark ayar hatasıdır.
- Formül: `E=\sum_b \frac{n_b}{n}\,|g_b-d_b|` · semboller: `g_b` gruptaki ortalama güven; `d_b` gruptaki gerçek doğruluk; `n_b` gruptaki cevap sayısı; `n` toplam cevap: 500; `E` ortalama boşluk
- Günlük örnek: Hava durumu “%70 yağmur” dediği günlerin onda yedisinde yağmışsa ona güvenirsiniz.
- Benzetmenin sınırı: Hava tahmini her gün sınanır. Modelin güven sözünü sizden başka sınayan yoktur.
- Bilimsel sınır: Sayılar kurgudur, belirli bir modelin ölçümü değildir. Kalibrasyon modele ve soru türüne göre değişir.
- Çıkarım: “Eminim” sözünü değil, geçmişte kaç kez tutturduğunu sorun.
- Kaynak: src/yeni-hesap.ts. · [Guo vd., 2017](https://arxiv.org/abs/1706.04599)

## 73. %75 başarı, ama kaç denemede?
- Öğrenme hedefi: Bir başarı yüzdesinin yanına deneme sayısından gelen güven aralığını yazabilmek.
- Ana kavram: Güven aralığı.
- Görsel mekanizma: Derinlik deneme sayısı, genişlik olası gerçek başarı aralığıdır.
- Formül: `\frac{\hat p+\frac{z^2}{2n}\pm z\sqrt{\frac{\hat p(1-\hat p)}{n}+\frac{z^2}{4n^2}}}{1+\frac{z^2}{n}}` · semboller: `\hat p` gözlenen başarı oranı; `n` deneme sayısı; `z` %95 güven için 1,96; `\pm` aralığın iki ucu
- Günlük örnek: Üç kişinin beğendiği film ile üç bin kişinin beğendiği film aynı puanı alabilir; güveniniz aynı olmaz.
- Benzetmenin sınırı: Film puanı zevktir. Sınav sorusunun doğru cevabı bellidir ve sayılabilir.
- Bilimsel sınır: Sorular bağımsız ve gerçek işi temsil ediyor varsayılır.
- Çıkarım: Yüzdenin yanında deneme sayısı yazmıyorsa yüzdeye bakmayın.
- Kaynak: src/ileri-hesap.ts. · [Wilson, 1927](https://doi.org/10.1080/01621459.1927.10502953)

## 74. Uzun belgede kaybolan sayfa
- Öğrenme hedefi: Uzun belgeyi bölüm bölüm sorup istisnayı bulabilmek.
- Ana kavram: Uzun bağlamda ortadaki bilginin kaçması.
- Görsel mekanizma: 60 sayfa yan yana. Işık, modelin daha rahat kullandığı yerleri temsil eder.
- Günlük örnek: Uzun bir düğün konuşmasından başını ve sonunu hatırlarsınız, ortasını değil.
- Benzetmenin sınırı: Sizin dikkatiniz yorulur. Model yorulmaz; bu, eğitiminden ve yapısından kaynaklanan bir eğilimdir ve modele göre değişir.
- Bilimsel sınır: Işık temsilîdir, ölçüm değildir. Belge kurgudur. Yeni modellerde bu sorun azalmış olabilir; yine de sınanmalıdır.
- Çıkarım: “Yükledim” demek “hepsini doğru okudu” demek değildir.
- Kaynak: Liu vd., 2024. · [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/)

## 75. Aynı sayı, iki ayrı izlenim
- Öğrenme hedefi: Kesik eksenli grafiği fark edip doğru okuyabilmek.
- Ana kavram: Grafik okuryazarlığı.
- Görsel mekanizma: Aynı iki sütun iki kez ölçülür. Eksen önce 720’den, sonra sıfırdan başlar; fark kendiliğinden küçülür.
- Formül: `\frac{b-k}{a-k}\;\neq\;\frac{b}{a}` · semboller: `a` birinci değer: 730; `b` ikinci değer: 750; `k` eksenin başladığı yer: 720; `\neq` eşit değil: göz soldakini, akıl sağdakini görmeli
- Günlük örnek: İki çocuğu tabureye çıkarıp yalnız başlarını gösterirseniz biri dev gibi görünür.
- Benzetmenin sınırı: Tabureyi fark edersiniz. Eksenin başındaki küçük sayıyı ise çoğu okur atlar.
- Bilimsel sınır: Kesik eksen her zaman hile değildir; küçük değişimi göstermek için açıkça belirtilerek kullanılabilir.
- Çıkarım: Yapay zekânın çizdiği grafikte önce eksenin başladığı yere bakın.
- Kaynak: src/yeni-hesap.ts. · [Cleveland ve McGill, 1984](https://doi.org/10.1080/01621459.1984.10478080)

## 76. Toplam doğru, sonuç ters
- Öğrenme hedefi: Toplamdaki sıralamanın gruplar ayrılınca neden ters dönebildiğini gösterebilmek.
- Ana kavram: Simpson paradoksu.
- Görsel mekanizma: Her taş bir başvurudur; renkli olanlar aynı gün bitenlerdir.
- Formül: `\frac{a_1}{n_1}>\frac{b_1}{m_1},\;\frac{a_2}{n_2}>\frac{b_2}{m_2}\;\not\Rightarrow\;\frac{a_1+a_2}{n_1+n_2}>\frac{b_1+b_2}{m_1+m_2}` · semboller: `a_i` A masasında biten iş; `n_i` A masasına gelen iş; `b_i` B masasında biten iş; `m_i` B masasına gelen iş
- Günlük örnek: Ağır hastaları kabul eden hastanenin ölüm oranı yüksek görünür; sebep kötü bakım değildir.
- Benzetmenin sınırı: Hastanede hastanın durumu ölçülür. Kayıtta “işin zorluğu” sütunu yoksa bunu fark edemezsiniz.
- Bilimsel sınır: Sayılar anlatım için kurgudur.
- Çıkarım: Ortalamayı okumadan önce “kimler, hangi işler?” diye sorun.
- Kaynak: src/ileri-hesap.ts. · [Simpson, 1951](https://doi.org/10.1111/j.2517-6161.1951.tb00088.x)

## 77. Verideki haksızlık cevaba geçer
- Öğrenme hedefi: Dengesiz örneklerin eşit adaylara farklı sonuç ürettiğini gösterebilmek.
- Ana kavram: Öğrenilmiş önyargı.
- Görsel mekanizma: 40 geçmiş kayıt, 40 blok. Renkli bloklar “uygun” işaretlenmiş. Model yalnızca bu oranı öğrenir; küre o orana yükselir.
- Formül: `p=\frac{k+1}{n+2}` · semboller: `p` modelin “uygun” tahmini; `k` grupta “uygun” işaretlenen sayısı; `n` gruptaki kayıt sayısı, 20; `+1,\;+2` az veride aşırı sonuca gitmeyi önleyen düzeltme
- Günlük örnek: Hep aynı mahalleden müşteri gören esnaf, herkesin öyle alışveriş ettiğini sanır.
- Benzetmenin sınırı: Esnaf uyarılınca durup düşünebilir. Model uyarılmaz; verisi ve ölçütü değiştirilir.
- Bilimsel sınır: Sayılar kurgudur, gerçek bir işe alım kaydı değildir. Dengeleme tek başına adaleti garanti etmez; kişiler hakkındaki kararı insan verir.
- Çıkarım: Geçmişi taklit eden sistem, geçmişin haksızlığını da taklit eder.
- Kaynak: NIST AI 600-1. · [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)

## 78. Kopyanın kopyası
- Öğrenme hedefi: Yapay üretilmiş veriyle yeniden eğitmenin çeşitliliği neden azalttığını gösterebilmek.
- Ana kavram: Model çöküşü.
- Görsel mekanizma: İlk veri ve yirmi kuşak yan yana. Her tepe, yalnız önceki kuşağın on iki örneğinden öğrenilmiştir; tepeler gitgide daralır.
- Formül: `\sigma_{g+1}=\sqrt{\tfrac1n\sum_i(x_i-\bar x)^2}` · semboller: `\sigma` çeşitlilik: tepenin genişliği; `g` kuşak numarası; `n` görülen örnek: 12; `x_i` önceki kuşağın ürettiği örnek; `\bar x` o örneklerin ortalaması
- Günlük örnek: Fotokopinin fotokopisi: önce ince çizgiler gider, sonra yazı.
- Benzetmenin sınırı: Fotokopide bozulmayı gözünüzle görürsünüz. Metinde cümleler düzgün kalır, yalnız çeşit azalır.
- Bilimsel sınır: Tek boyutlu, çok küçük örnekli bir benzetim. Gerçek veri karıştırıldığında çöküş büyük ölçüde önlenir.
- Çıkarım: Özgün belge değerlidir: yapay özet, kaynağın yerine arşivlenmez.
- Kaynak: src/yeni-hesap.ts. · [Shumailov vd., 2024](https://doi.org/10.1038/s41586-024-07566-y)

## 79. Rüzgâr nereden eserse
- Öğrenme hedefi: Sorunun yönünün cevabı eğebildiğini fark edip tarafsız soru yazabilmek.
- Ana kavram: Dalkavukluk (sycophancy).
- Görsel mekanizma: Başak tarlası cevaptır, rüzgâr sorunun tonu. Eğilme açısı onay oranıdır.
- Günlük örnek: “Yeni saçım yakışmış, değil mi?” sorusunun cevabı baştan bellidir.
- Benzetmenin sınırı: Arkadaşınız sizi kırmamak için öyle der. Modelin niyeti yoktur; beğenilen cevaplarla eğitildiği için o yöne kayar.
- Bilimsel sınır: Oranlar gösterim için seçilmiş 12’şer kurgu cevabın payıdır (2/12 ve 10/12); belirli bir modelin ölçümü değildir. Eğilim araştırmalarda gösterilmiştir.
- Çıkarım: Onay isterseniz onay alırsınız. Değerlendirme istiyorsanız soruyu tarafsız kurun.
- Kaynak: Sharma vd., 2023. · [Araştırma](https://www.anthropic.com/research/towards-understanding-sycophancy-in-language-models)

## 80. Belgenin içindeki emir
- Öğrenme hedefi: Dış belgedeki metnin yetki vermediğini ve sınırın sistemde kurulması gerektiğini söyleyebilmek.
- Ana kavram: Talimat enjeksiyonu (prompt injection).
- Görsel mekanizma: Belgedeki gizli satır eylemlere uzanır; yetki sınırı onu keser, okuma geçer.
- Günlük örnek: Kargo kutusundan “kasayı aç” yazan bir not çıksa kasayı açmazsınız.
- Benzetmenin sınırı: Siz notu kimin yazdığını düşünürsünüz. Model bütün metni aynı masada görür; kimin söylediğini her zaman ayıramaz.
- Bilimsel sınır: Kurgu bir durum. Hiçbir uyarı cümlesi tam koruma sağlamaz; asıl koruma, dar yetki ve onaydır.
- Çıkarım: Belge bilgidir, emir değildir. Yetkiyi belge değil, siz verirsiniz.
- Kaynak: Greshake vd., 2023. · [Araştırma](https://arxiv.org/abs/2302.12173) · [KVKK, Etken Yapay Zekâ](https://www.kvkk.gov.tr/Icerik/8683/etken-yapay-zeka-agentic-ai)

## 81. Tanıdık ses kanıt değildir
- Öğrenme hedefi: Taklit sesle yapılan dolandırıcılığa karşı doğrulama adımını uygulayabilmek.
- Ana kavram: Sentetik ses.
- Görsel mekanizma: Üstte gerçek, altta taklit ses dalgası. Göz de kulak da ayıramaz; ayıran şey ikinci kanaldan dönen aramadır.
- Günlük örnek: Kapıyı “benim” diyene değil, gözetleme deliğinden gördüğünüze açarsınız.
- Benzetmenin sınırı: Delikten yüzü görürsünüz. Artık görüntü de taklit edilebiliyor; bu yüzden numarayı siz çevirmelisiniz.
- Bilimsel sınır: Dalgalar matematikle çizildi, gerçek bir kişinin sesi kullanılmadı.
- Çıkarım: Acele ettiren ses ne kadar tanıdıksa, geri arama o kadar gereklidir.
- Kaynak: src/yeni-hesap.ts. · [FTC uyarısı, 2023](https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes)

## 82. İşe yaramayan veriyi hiç vermeyin
- Öğrenme hedefi: Bir iş için gerekmeyen kişisel alanları ayırabilmek.
- Ana kavram: Veri minimizasyonu.
- Görsel mekanizma: Tablonun altı satırı ve dört sütunu; gereksiz sütunlar yere iner.
- Günlük örnek: Terziye pantolon boyunu kısaltması için kimliğinizi göstermezsiniz.
- Benzetmenin sınırı: Terzi unutur. Dijital bir hizmette veri kayıtlarda kalabilir; geri almak her zaman mümkün olmaz.
- Bilimsel sınır: Kayıtlar kurgudur. Adı silmek her zaman yetmez; az kişilik gruplarda kişi yine tanınabilir. Kurumunuzun veri politikası ve KVKK esastır.
- Çıkarım: Önce şunu sorun: Bu bilgi olmadan iş yapılabiliyor mu? Evetse, vermeyin.
- Kaynak: KVKK temel ilkeleri. · [6698 sayılı Kanun](https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=6698&MevzuatTur=1&MevzuatTertip=5) · [KVKK, Etken Yapay Zekâ](https://www.kvkk.gov.tr/Icerik/8683/etken-yapay-zeka-agentic-ai)

## 83. Üç bilgi, bir kişi
- Öğrenme hedefi: Adı silinmiş bir kaydın neden hâlâ kişisel veri olabileceğini gösterebilmek.
- Ana kavram: Yeniden tanımlama riski.
- Görsel mekanizma: 5.000 kurgu kişi bir meydanda. Her bilgi bir süzgeçtir; meydanda kalanlar azalır.
- Formül: `n\approx\frac{N}{m_1\,m_2\,m_3}=\frac{5000}{20\cdot 60\cdot 2}\approx 2` · semboller: `N` listedeki kişi: 5.000; `m_1` mahalle sayısı: 20; `m_2` doğum yılı sayısı: 60; `m_3` cinsiyet: 2; `n` aynı üç bilgiyi taşıyan kişi
- Günlük örnek: “Üçüncü kattaki, köpeği olan, geceleri çalışan komşu” dediğinizde ad gerekmez.
- Benzetmenin sınırı: Komşunuzu siz tanırsınız. Bir listeyi ise dünyanın öbür ucundaki biri başka bir listeyle eşleştirebilir.
- Bilimsel sınır: Kişiler kurgudur. ABD’de posta kodu, cinsiyet ve doğum tarihinin nüfusun yaklaşık %63’ünü tekil kıldığı hesaplandı (2000 sayımı).
- Çıkarım: Adı silmek anonim yapmaz; bilgiyi azaltmak gerekir.
- Kaynak: src/yeni-hesap.ts. · [Golle, 2006](https://crypto.stanford.edu/~pgolle/papers/census.html) · [Sweeney, 2000](https://dataprivacylab.org/projects/identifiability/paper1.pdf)

## 84. Sayıyı biraz bulandırmak
- Öğrenme hedefi: Eklenen gürültü ile gizlilik arasındaki dengeyi açıklayabilmek.
- Ana kavram: Diferansiyel gizlilik.
- Görsel mekanizma: Yatay eksen eklenen sapma, derinlik gizlilik ayarı, yükseklik olasılık yoğunluğudur.
- Formül: `\frac{P[M(D)\in S]}{P[M(D')\in S]}\le e^{\varepsilon},\qquad \text{gürültü}\sim\mathrm{Lap}\!\left(\tfrac{1}{\varepsilon}\right)` · semboller: `D,D'` tek kişi farkı olan iki liste; `M` yayımlanan sonuç; `\varepsilon` gizlilik ayarı; `\mathrm{Lap}` sivri tepeli gürültü
- Günlük örnek: Maaşınızı tam söylemeyip “şu civarda” demek gibi.
- Benzetmenin sınırı: Siz yuvarlarken istediğinizi seçersiniz. Burada bulanıklığın miktarı kuralla belirlenir.
- Bilimsel sınır: Tek bir sayım için geçerlidir. Aynı veriden çok sayıda sonuç yayımlanırsa koruma azalır.
- Çıkarım: Gizlilik ya var ya yok değildir; bedeli olan bir ayardır.
- Kaynak: src/ileri-hesap.ts. · [Dwork ve Roth, 2014](https://doi.org/10.1561/0400000042)

## 85. Her cevabın bir elektriği var
- Öğrenme hedefi: Yapay zekânın enerji kullanımını güvenilir bir kaynaktan okuyup ölçülü yorumlayabilmek.
- Ana kavram: Veri merkezi enerjisi.
- Görsel mekanizma: Kürelerin hacmi elektrik tüketimiyle orantılıdır.
- Günlük örnek: Boş odada yanan ampul küçük bir gider; bütün şehirde yanarsa bir santral ister.
- Benzetmenin sınırı: Ampulü kapatınca söndüğünü görürsünüz. Bir sorunun harcadığı elektriği hiçbir ekran size göstermez.
- Bilimsel sınır: Öngörü bir senaryodur; kesin değildir. Tek bir sorunun tüketimi modele ve uzunluğa göre çok değişir.
- Çıkarım: Küçük iş için küçük model: hem ucuz hem tutumlu.
- Kaynak: [IEA, Enerji ve Yapay Zekâ](https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary)

## 86. Güzel rapor, yanlış toplam
- Öğrenme hedefi: Yapay zekâ çıktısındaki sayıyı bağımsız araçla doğrulayabilmek.
- Ana kavram: Otomasyona aşırı güven.
- Görsel mekanizma: Her tohum bir liradır; sağdaki diskten yükselen yirmisi raporda eksik olandır.
- Formül: `T=\sum_{i=1}^{3}a_i=220+350+180=750` · semboller: `T` kontrol edilen toplam (TL); `a_1` T-102: 220; `a_2` T-103: 350; `a_3` T-104: 180
- Günlük örnek: Navigasyon “sağa dön” dese de önünüzde duvar varsa dönmezsiniz.
- Benzetmenin sınırı: Duvar gözünüzün önündedir. Yanlış toplam ise sayfada doğru gibi durur; ancak hesaplayınca görünür.
- Bilimsel sınır: 730 kurgu bir hatadır, belirli bir modelin ölçümü değildir. Güçlü modeller daha az yanılır; denetim ihtiyacı ortadan kalkmaz.
- Çıkarım: Sayıyı model yazsın, hesabı araç yapsın, imzayı insan atsın.
- Kaynak: NIST AI 600-1, insan–yapay zekâ etkileşimi. · [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)

## 87. Model motorsa, araba nerede?
- Öğrenme hedefi: Model, arayüz, araç ve ajan arasındaki farkı bir iş üzerinden anlatabilmek.
- Ana kavram: Model ve çevresindeki çalışma sistemi.
- Görsel mekanizma: Ortada model, çevresinde araçlar. Bakır taşlar isteği, petrol taşlar sonucu taşır. Dıştaki üç halka tek düzlemde kilitlenince izin çemberi olur.
- Formül: `\text{ajan}=\text{model}+\text{araç}+\text{döngü}+\text{izin}` · semboller: `\text{model}` metni ve kararı üretir; `\text{araç}` işi gerçekten yapar; `\text{döngü}` sonuca bakıp yeniden dener; `\text{izin}` nereye kadar gidebileceğini belirler
- Günlük örnek: Motor arabayı hareket ettirir; ama direksiyon, fren ve sürücü olmadan yola çıkmazsınız.
- Benzetmenin sınırı: Arabada parçalar sabittir. Burada araçlar ve izinler her işte yeniden belirlenir.
- Bilimsel sınır: ChatGPT, Claude, Codex ve Claude Code ürün adlarıdır; içlerinde çalışan model değişebilir. Özellikler hesaba ve tarihe göre farklılaşır. Eşitlik benzetmedir, ölçüm değildir.
- Çıkarım: Ürünün adı ile modelin adı aynı şey değildir. İşi araç yapar, model yönlendirir.
- Kaynak: [OpenAI](https://developers.openai.com/blog/codex-as-a-platform) · [Anthropic](https://code.claude.com/docs/en/how-claude-code-works)

## 88. Aynı anda altmış dört el
- Öğrenme hedefi: Ekran kartının neden yapay zekâ için uygun olduğunu tur sayısıyla açıklayabilmek.
- Ana kavram: Koşut hesap.
- Görsel mekanizma: Yatay eksen geçen tur, derinlik el sayısı, yükseklik biten iştir.
- Formül: `T=\left\lceil\frac{N}{P}\right\rceil=\left\lceil\frac{5338}{64}\right\rceil=84` · semboller: `N` yapılacak çarpma: 5.338; `P` aynı anda çalışan el: 64; `T` tur sayısı; `\lceil\ \rceil` yukarı yuvarla: son tur yarım kalsa da turdur
- Günlük örnek: Bir usta aşçı düğün pilavını tek başına yetiştiremez; pirinci kırk kişi birlikte ayıklar.
- Benzetmenin sınırı: Kırk kişi birbirine çarpar, konuşur, yorulur. Çiplerde sınırı çoğu kez hesap değil, verinin yolda geçen süresi koyar.
- Bilimsel sınır: El sayıları öğretim içindir. Gerçek kartlarda binlerce birim vardır ve hız bellek yoluna da bağlıdır.
- Çıkarım: Yapay zekâyı hızlandıran zekâ değil, aynı anda çalışmaktır.
- Kaynak: src/yeni-hesap.ts. · [Amdahl, 1967](https://doi.org/10.1145/1465482.1465560)

## 89. Bin işlemci neden bin kat hız etmez?
- Öğrenme hedefi: Bölünemeyen payın, işlemci sayısı ne olursa olsun hızı nasıl sınırladığını hesaplayabilmek.
- Ana kavram: Amdahl yasası.
- Görsel mekanizma: Yükseklik hızlanma katıdır.
- Formül: `S(n)=\frac{1}{(1-p)+\dfrac{p}{n}},\qquad \lim_{n\to\infty}S=\frac{1}{1-p}` · semboller: `S` hızlanma katı; `p` bölünebilen pay; `n` işlemci sayısı; `1-p` sırayla yapılan pay
- Günlük örnek: Dokuz kişi bir kuyuyu dokuz kat hızlı kazamaz: çukura aynı anda bir kişi girer.
- Benzetmenin sınırı: Kuyuda sınırı yer koyar. Bilgisayarda sınırı işin birbirini bekleyen adımları koyar.
- Bilimsel sınır: Veri taşıma ve bekleme süreleri hesaba katılmadı; gerçek hızlanma daha düşüktür.
- Çıkarım: Hızı, bölünemeyen parça belirler.
- Kaynak: src/ileri-hesap.ts. · [Amdahl, 1967](https://doi.org/10.1145/1465482.1465560)

## 90. Önce işi tartın, sonra modeli seçin
- Öğrenme hedefi: Bir işi altı ölçüyle değerlendirip uygun model basamağını gerekçesiyle seçebilmek.
- Ana kavram: Görev profili.
- Görsel mekanizma: Üç iş, üç altıgen. Her köşe bir ölçüdür; sütun, o köşenin puanı kadar yükselir.
- Günlük örnek: Bir çiviye balyozla vurulmaz; duvarı da çekiç yıkmaz.
- Benzetmenin sınırı: Çiviyle duvarı gözle ayırırsınız. İki yazılı istek ise aynı uzunlukta olup bambaşka risk taşıyabilir.
- Bilimsel sınır: Puanlar kurgudur ve eşikler bizim önerimizdir; kurumunuz kendi eşiğini belirlemelidir.
- Çıkarım: Model seçimi modelle değil, işle başlar.
- Kaynak: src/arac-hesap.ts. · [Model seçme rehberi](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)

## 91. Üç ayrı düğme
- Öğrenme hedefi: Model büyüklüğü, düşünme düzeyi ve bağlamı birbirinden ayırabilmek.
- Ana kavram: Ayar uzayı.
- Görsel mekanizma: Üç taş ölçek. Birinin sürgüsü kayarken öbürleri yerinde kalır: üçü ayrı ayarlardır.
- Günlük örnek: Fotoğraf makinesinde objektif, pozlama ve çerçeve ayrı ayarlardır; bulanık fotoğrafın çaresi her zaman pahalı makine değildir.
- Benzetmenin sınırı: Fotoğrafın bulanık olduğunu hemen görürsünüz. Yanlış cevap ise düzgün cümlelerle gelir.
- Bilimsel sınır: Beş düzey adı Claude belgelerindendir; her modelde hepsi bulunmaz. Düşünme düzeyi kesin bir bütçe değil, bir yönlendirmedir.
- Çıkarım: Sonuç kötüyse sırayla bakın: bağlam, düşünme düzeyi, en son model.
- Kaynak: [Düşünme düzeyi](https://platform.claude.com/docs/en/build-with-claude/effort)

## 92. Aynı iş, 80 kat fark
- Öğrenme hedefi: Token sayısından yaklaşık maliyet hesaplayabilmek.
- Ana kavram: Giriş ve çıkış tokenı ayrı ücretlenir.
- Görsel mekanizma: Kürelerin hacmi iş başına bedelle orantılıdır.
- Formül: `C=\frac{T_g\,p_g+T_c\,p_c}{10^{6}}` · semboller: `C` işin bedeli (USD); `T_g` giriş tokenı, 10.000; `T_c` çıkış tokenı, 2.000; `p_g,\;p_c` milyon token başına giriş ve çıkış fiyatı; `10^{6}` bir milyon
- Günlük örnek: Bir mektup için kargo uçağı kiralamazsınız; posta yeter.
- Benzetmenin sınırı: Postanın ne taşıyabildiği bellidir. Modelin yetip yetmediği ancak kendi işinizde denenerek anlaşılır.
- Bilimsel sınır: Resmî fiyat sayfaları, 27.12.2026. Standart API, kısa bağlam; vergi, araç, önbellek ve düşünme tokenı hariç. *Haiku 5.5 için başlangıç fiyatı. Aynı basamaktaki modeller eşdeğer değildir.
- Çıkarım: En iyi model, işi doğru yapan en ucuz modeldir.
- Kaynak: [OpenAI](https://developers.openai.com/api/docs/pricing) · [Google](https://aistudio.google.com/docs/pricing) · [Anthropic](https://platform.claude.com/docs/en/models/overview)

## 93. Önce ucuz, gerekirse pahalı
- Öğrenme hedefi: İşleri modeller arasında kademelendirmenin maliyetini hesaplayabilmek.
- Ana kavram: Model kademesi.
- Görsel mekanizma: İki katlı bir düzlem. Kolay işler üstteki camda kalır; beşte biri aşağıdaki büyük modele düşer. 1 taş 0,0001 dolar.
- Formül: `C=c_1+q\,c_2` · semboller: `c_1` küçük modelin bedeli: 0,002; `c_2` büyük modelin bedeli: 0,160; `q` büyüğe giden pay: 0,20; `C` iş başına ortalama bedel
- Günlük örnek: Aile hekimi çoğu derdi çözer; gerekeni uzmana gönderir.
- Benzetmenin sınırı: Hekim sınırını bilir ve sevk eder. Küçük model yanıldığını bilmez; sevk kararını sizin kontrolünüz verir.
- Bilimsel sınır: Beşte bir payı varsayımdır, kendi işinizde ölçün. Fiyatlar 27.12.2026 tarihlidir ve kontrol bedeli eklenmemiştir.
- Çıkarım: Büyük modeli varsayılan değil, istisna yapın.
- Kaynak: src/yeni-hesap.ts. · [Chen vd., 2023](https://arxiv.org/abs/2305.05176)

## 94. Büyük işi parçalayın, her parçayı ehline verin
- Öğrenme hedefi: Bir işi parçalarına ayırıp her parçayı uygun araca, modele ya da insana verebilmek.
- Ana kavram: İş ayrıştırma.
- Görsel mekanizma: Tek büyük blok dört akışa bölünür. Yığınlar bedeldir: 1 taş 0,0001 dolar.
- Formül: `C=c_1+0+c_2` · semboller: `C` toplam bedel; `c_1` ayıklama, küçük model: 0,0014 $; `0` toplama: betik, model bedeli yok; `c_2` yorum, büyük model: 0,064 $
- Günlük örnek: Düğün yemeğinde pilavı aşçı yapar, hesabı muhasebeci tutar, davetiyeyi siz imzalarsınız.
- Benzetmenin sınırı: Aşçı ile muhasebeci konuşup anlaşır. Parçalar arasında bilgiyi siz taşımazsanız kimse taşımaz.
- Bilimsel sınır: Parça büyüklükleri örnektir, fiyatlar 27.12.2026 tarihlidir. Çok küçük işlerde bölmenin zahmeti kazancı aşar.
- Çıkarım: Hesabı betiğe, yorumu modele, kararı insana verin.
- Kaynak: src/arac-hesap.ts.

## 95. Puan tablosu nasıl okunur?
- Öğrenme hedefi: Bir karşılaştırma puanının neyi gösterip neyi göstermediğini söyleyebilmek.
- Ana kavram: Ortak ölçüt ve sınırı.
- Görsel mekanizma: 21 model aynı ölçekte. Çubuk uzunluğu tam puandır; mavi renk, ağırlığı indirilebilen modeldir.
- Günlük örnek: Otomobil testinde birinci gelen araç, sizin dar sokağınıza sığmayabilir.
- Benzetmenin sınırı: Araba testinde ölçüler elle tutulur. Burada puan, birçok farklı sınavın birleşimidir.
- Bilimsel sınır: Artificial Analysis Intelligence Index, yayımlanan en yüksek ayarlar, 27.12.2026. Düşünme düzeyleri farklı olduğu için birebir eşdeğer kıyas değildir. Liste seçkidir; sıralama hızla değişir.
- Çıkarım: Sıralama bir başlangıçtır; seçimi kendi işinizle sınayarak yapın.
- Kaynak: [Güncel tablo](https://artificialanalysis.ai/models/releases) · [Yöntem](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

## 96. Aynı fiyata daha iyisi var mı?
- Öğrenme hedefi: Fiyat ile puanı birlikte okuyup başka modelin geride bıraktığı seçenekleri eleyebilmek.
- Ana kavram: Pareto sınırı.
- Görsel mekanizma: Sağa gittikçe pahalı, yukarı çıktıkça yüksek puan. Bakır kenar, kimsenin hem ucuz hem iyi olarak geçemediği modellerdir.
- Günlük örnek: Pazarda aynı domatesi biri otuza, biri kırka satıyorsa kırka alan pazarı dolaşmamıştır.
- Benzetmenin sınırı: Domatesi elinize alıp bakarsınız. Puan, sizin işinize benzemeyen bir sınavdan gelir.
- Bilimsel sınır: Fiyat ve puanlar 27.12.2026 tarihlidir; birkaç puanlık fark ölçüm hatası olabilir. Puan en yüksek ayarda ölçüldü, bedel ise standart örnek içindir. Haiku’da başlangıç fiyatı alındı.
- Çıkarım: Önce geride kalanları eleyin, kalanları kendi işinizle sınayın.
- Kaynak: src/deney.ts.

## 97. Yeni sürüm, eski sınav
- Öğrenme hedefi: Model güncellendiğinde kendi sınama kümenizle karşılaştırma yapabilmek.
- Ana kavram: Gerileme sınaması.
- Görsel mekanizma: On iki soru, iki sıra lamba. Önce eski sürüm, sonra yeni sürüm yanar; altıncı lamba bu kez söner.
- Günlük örnek: Telefon güncellenir, her şey hızlanır; bir tek sizin her gün kullandığınız düğme kaybolur.
- Benzetmenin sınırı: Kaybolan düğmeyi hemen fark edersiniz. Bozulan cevabı ancak aynı soruyu yeniden sorarsanız görürsünüz.
- Bilimsel sınır: Sorular ve sonuçlar kurgudur. On iki soru eğilim gösterir, kesin sıralama vermez.
- Çıkarım: Kendi 12 sorunuzu yazın; her güncellemede yeniden sorun.
- Kaynak: src/yeni-hesap.ts. · [NIST AI 600-1](https://doi.org/10.6028/NIST.AI.600-1)

## 98. 9’dan 11’e çıktı. Şans olabilir mi?
- Öğrenme hedefi: Küçük bir sınavdaki farkın şansla açıklanıp açıklanamayacağını hesaplayabilmek.
- Ana kavram: Eşli karşılaştırma sınaması.
- Görsel mekanizma: Her küre on altı olası sonuçtan biridir; bakır olanlar gözlenen kadar ya da daha dengesizdir.
- Formül: `p=\frac{1}{2^{n}}\sum_{|2k-n|\,\ge\,d}\binom{n}{k}` · semboller: `n` sonucu değişen soru: 4; `k` düzelen soru sayısı; `d` gözlenen dengesizlik: 3 − 1 = 2; `p` fark yokken bunu görme olasılığı
- Günlük örnek: Dört atışta üç tura gelen para hileli sayılmaz.
- Benzetmenin sınırı: Parayı bin kez atabilirsiniz. Sınav sorusunu siz yazarsınız; on iki yerine altmış soru gerçek bir emektir.
- Bilimsel sınır: Kesin McNemar sınaması. “Fark kanıtlanmadı” demek “fark yok” demek değildir.
- Çıkarım: Küçük sınavda büyük söz söylemeyin: soru sayısını artırın.
- Kaynak: src/arac-hesap.ts. · [McNemar, 1947](https://doi.org/10.1007/BF02295996)

## 99. İndirilebilir model ne demek?
- Öğrenme hedefi: Açık ağırlık, lisans, donanım ve ücret konularını ayırabilmek.
- Ana kavram: Açık ağırlıklı model.
- Görsel mekanizma: Kürelerin hacmi dosya boyuyla orantılıdır; tel küre 24 GB’lık bir ekran kartıdır.
- Günlük örnek: Komşunuz börek tarifini verdi diye fırın, malzeme ve ustalık da gelmez.
- Benzetmenin sınırı: Tarifi okuyunca ne yaptığını anlarsınız. Ağırlık dosyası ise milyarlarca sayıdır; okuyarak anlaşılmaz.
- Bilimsel sınır: Ollama kütüphanesindeki indirme boyutları, 27.12.2026; çalıştırmak için ek bellek gerekir. Ollama bir model değil, model çalıştırma aracıdır.
- Çıkarım: “Açık” sözcüğünü görünce üç soru sorun: lisansı ne, donanımım yeter mi, kim bakacak?
- Kaynak: [Muse Glimmer 1.5](https://ollama.com/library/muse-glimmer-1.5) · [Qwen4](https://ollama.com/library/qwen4) · [Mistral 5 Nano](https://ollama.com/library/mistral-5-nano) · [DeepSeek V4.1](https://ollama.com/library/deepseek-v4.1-flash)

## 100. Verim nereye gidiyor?
- Öğrenme hedefi: Arayüzün, komutun ve modelin nerede çalıştığını ayrı ayrı sorabilmek.
- Ana kavram: Çalıştırma yeri.
- Görsel mekanizma: Solda bilgisayarınız, sağda uzak sunucu. Köprüden geçen taşlar gönderilen metindir.
- Günlük örnek: Telefonunuzdaki hava durumu uygulaması cebinizdedir; hesap cebinizde yapılmaz.
- Benzetmenin sınırı: Hava durumunda gönderdiğiniz bilgi azdır. Burada bütün bir dosyanın içeriği gidebilir.
- Bilimsel sınır: Akan taş sayısı temsilîdir. Saklama ve eğitimde kullanma koşulları ürüne ve sözleşmeye göre değişir; kurumunuzun onayladığı ortamı kullanın.
- Çıkarım: Üç soru: Ekran nerede, komut nerede, model nerede?
- Kaynak: [Claude Code nasıl çalışır?](https://code.claude.com/docs/en/how-claude-code-works)

## 101. Hangi işe hangi araç?
- Öğrenme hedefi: Bir işi kural, küçük model veya büyük model basamağına yerleştirebilmek.
- Ana kavram: Yeterli olan en basit araç.
- Görsel mekanizma: Her teras bir araç düzeyidir; yükseklik maliyeti ve denetim ihtiyacını anlatır.
- Günlük örnek: Evde ampul değiştirmek için tabure, çatıya çıkmak için iskele gerekir. Tabureyle başlayın.
- Benzetmenin sınırı: Çatının yüksekliği bellidir. İşin zorluğu ise çoğu zaman denemeden anlaşılmaz.
- Bilimsel sınır: Örnek modeller pilot önerisidir, eşdeğerlik iddiası değildir. Veri hassassa basamaktan önce ortamın onaylı olup olmadığına bakılır.
- Çıkarım: Aşağıdan başlayın. Yetmediğini gördüğünüzde bir basamak çıkın.
- Kaynak: Sağlayıcıların model seçme kılavuzları. · [OpenAI](https://developers.openai.com/api/docs/guides/model-selection) · [Google](https://aistudio.google.com/docs/choosing-a-model) · [Anthropic](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)

## 102. Kapıların gerçek adları
- Öğrenme hedefi: Dört sağlayıcının sohbet, IDE ve komut satırı araçlarını adıyla eşleştirebilmek.
- Ana kavram: Sağlayıcı, uygulama ve model ayrımı.
- Görsel mekanizma: Satırlar sağlayıcı, sütunlar kapıdır; tablo sütun sütun dolar.
- Günlük örnek: Telefon hattı alırken önce operatörü, sonra tarifeyi seçersiniz; üç hattı birden almazsınız.
- Benzetmenin sınırı: Numaranızı başka operatöre taşıyabilirsiniz. Sohbet geçmişi ise kendiliğinden taşınmaz.
- Bilimsel sınır: Tablo en çok bilinen dört sağlayıcıyı gösterir; bir öneri sırası değildir. Kurumunuzun onayladığını kullanın.
- Çıkarım: Bir sağlayıcı, bir kapı, bir iş.
- Kaynak: [Claude indirme](https://claude.com/download) · [ChatGPT masaüstü](https://learn.chatgpt.com/docs/app) · [Copilot CLI](https://github.com/github/copilot-cli) · [Google araçları](https://antigravity.google/download)

## 103. İki sohbet ekranı, aynı üç düğme
- Öğrenme hedefi: Claude ve ChatGPT ekranında dosya ekleme, model seçme ve veri ayarının yerini bulabilmek.
- Ana kavram: Sohbet arayüzünün ortak düzeni.
- Görsel mekanizma: İki pencere yan yana durur; aynı işi yapan düğmeler aynı anda parlar.
- Günlük örnek: Kiralık arabaya binince önce aynayı ayarlarsınız; marka değişse de aynanın yeri aynıdır.
- Benzetmenin sınırı: Arabada aynanın yeri yıllarca değişmez. Bu ekranlar birkaç ayda bir yenilenir.
- Bilimsel sınır: Çizimler sadeleştirilmiştir, ekran görüntüsü değildir. Düğmelerin yeri sürüme, dile ve pakete göre değişebilir.
- Çıkarım: Önce veri ayarı, sonra ilk soru.
- Kaynak: [Claude fiyatları](https://claude.com/pricing) · [ChatGPT masaüstü](https://learn.chatgpt.com/docs/app)

## 104. İndirmeden önce adresi okuyun
- Öğrenme hedefi: Resmî indirme adresini taklitten ayırabilmek.
- Ana kavram: Alan adının okunuşu.
- Görsel mekanizma: Üç arama sonucu belirir; adresin sahibi olan parça tek tek işaretlenir.
- Günlük örnek: Bankanızı, kapıdaki tabelaya değil elinizdeki karttaki numaraya bakarak ararsınız.
- Benzetmenin sınırı: Sahte şubeyi kurmak pahalıdır. Sahte sayfayı kurmak ise birkaç dakikalık iştir.
- Bilimsel sınır: Sahte adres kurgudur. .com.tr gibi iki parçalı uzantılarda sahibin adı bir önceki parçadadır.
- Çıkarım: Ada değil, adrese bakın.
- Kaynak: [Claude indirme](https://claude.com/download) · [Codex kurulumu](https://learn.chatgpt.com/docs/codex/cli)

## 105. Claude’u bilgisayara kurmak
- Öğrenme hedefi: Claude masaüstü uygulamasını resmî adresten kurup üç bölümünü tanıyabilmek.
- Ana kavram: Masaüstü uygulamasının kurulumu.
- Görsel mekanizma: İndirme sayfası, giriş ve uygulamanın üç bölümü art arda açılır.
- Günlük örnek: Ayakkabıyı almadan önce ayağınıza geçirip birkaç adım yürürsünüz.
- Benzetmenin sınırı: Mağazada bütün ayakkabı denenir. Ücretsiz pakette ise uygulamanın yalnız bir bölümü açıktır.
- Bilimsel sınır: Linux sürümü beta aşamasındadır. Kurum bilgisayarında kurulum izni gerekebilir.
- Çıkarım: Resmî adres, giriş, önce Chat.
- Kaynak: [Claude indirme](https://claude.com/download) · [Masaüstüne başlangıç](https://code.claude.com/docs/en/desktop-quickstart)

## 106. ChatGPT’yi bilgisayara kurmak
- Öğrenme hedefi: ChatGPT masaüstü uygulamasını kurup sohbet ile Codex’i ayırt edebilmek.
- Ana kavram: Tek uygulamada sohbet ve ajan.
- Görsel mekanizma: İndirme, kenar çubuğundaki iki ad ve izin kipi sırayla görünür.
- Günlük örnek: Yeni gelen stajyere masasını gösterirsiniz, kasanın anahtarını ilk gün vermezsiniz.
- Benzetmenin sınırı: Stajyer zamanla tanınır. Ajan ise her yeni işte aynı dikkatle sınanmalıdır.
- Bilimsel sınır: Codex’in ücretsiz ve Go paketlerindeki kapsamı sınırlıdır ve kademeli açılmaktadır.
- Çıkarım: Yazı için ChatGPT, klasör için Codex.
- Kaynak: [ChatGPT masaüstü](https://learn.chatgpt.com/docs/app) · [Windows uygulaması](https://learn.chatgpt.com/docs/windows/windows-app)

## 107. Önce boş bir çalışma masası: VS Code
- Öğrenme hedefi: VS Code’u uygun kurulum türüyle kurup bir iş klasörü açabilmek.
- Ana kavram: Düzenleyici ile ajanın ayrı kurulması.
- Görsel mekanizma: Kurulum türü seçilir, klasör açılır; ajan bölmesi henüz boştur.
- Günlük örnek: Mutfağı kurarsınız, aşçı sonra gelir; aşçı değişse de tezgâh yerinde kalır.
- Benzetmenin sınırı: Mutfakta bir aşçı çalışır. Burada birkaç eklenti yan yana durabilir ve aynı dosyaya dokunabilir.
- Bilimsel sınır: VS Code tek IDE değildir; JetBrains ürünleri ve Cursor da ajan eklentilerini çalıştırır.
- Çıkarım: Önce klasör açılır, sonra ajan çağrılır.
- Kaynak: [VS Code, Windows kurulumu](https://code.visualstudio.com/docs/setup/windows)

## 108. Eklentiyi adından değil yayıncısından tanıyın
- Öğrenme hedefi: Claude Code ve Codex eklentisini doğru yayıncıdan kurabilmek.
- Ana kavram: Yayıncı denetimi.
- Görsel mekanizma: Eklenti listesi süzülür, yayıncı adı işaretlenir, ajan bölmesi açılır.
- Günlük örnek: Kapıya gelenin yeleğine değil, kimliğine bakarsınız.
- Benzetmenin sınırı: Kimliği bir kez görmek yeter. Eklenti ise güncellendikçe değişir; yetkisine arada yeniden bakın.
- Bilimsel sınır: Listedeki ikinci eklenti kurgudur. Kurum bilgisayarında eklenti kurmak izne bağlı olabilir.
- Çıkarım: Önce yayıncı, sonra Install.
- Kaynak: [Claude Code eklentisi](https://code.claude.com/docs/en/vs-code) · [Codex eklentisi](https://learn.chatgpt.com/docs/codex/ide)

## 109. Claude Code: tek satırla kurulum
- Öğrenme hedefi: Claude Code’u PowerShell’den kurup kurulumu sınayabilmek.
- Ana kavram: Komut satırı aracının kurulumu.
- Görsel mekanizma: Terminal kendi kendine yazar: kurulum, sürüm denetimi, iş klasörü ve giriş.
- Günlük örnek: Kontağı çevirmeden önce doğru arabaya bindiğinize bakarsınız.
- Benzetmenin sınırı: Yanlış araba çalışmaz. Komut ise yanlış klasörde de sessizce çalışır.
- Bilimsel sınır: macOS ve Linux’ta komut farklıdır. API hesabıyla da girilebilir; o zaman kullandıkça ödenir.
- Çıkarım: Kurun, sürüme bakın, klasöre geçin, başlayın.
- Kaynak: [Kurulum](https://code.claude.com/docs/en/setup) · [Başlangıç](https://code.claude.com/docs/en/quickstart)

## 110. Codex CLI: aynı yol, başka anahtar
- Öğrenme hedefi: Codex CLI’yi kurup ChatGPT hesabıyla güvenli bir ilk istek verebilmek.
- Ana kavram: Abonelikle giriş ve okuyan ilk istek.
- Görsel mekanizma: Kurulum satırı, giriş seçimi ve yalnız okuyan bir istek art arda oynar.
- Günlük örnek: Yeni eve girince önce odaları gezersiniz; duvarı ilk gün yıkmazsınız.
- Benzetmenin sınırı: Ev siz bakarken değişmez. Klasörü başkaları da kullanıyorsa okuduğunuz sürüm az sonra eskiyebilir.
- Bilimsel sınır: Komut satırı ve IDE eklentisi Plus ve üstü paketlerde yer alır. API anahtarıyla giriş ayrıca ücretlendirilir.
- Çıkarım: İlk istek okusun, ikincisi yazsın.
- Kaynak: [Codex CLI](https://learn.chatgpt.com/docs/codex/cli) · [Kaynak kodu](https://github.com/openai/codex)

## 111. Üç kapıya bir abonelik
- Öğrenme hedefi: Bir paketin hangi kapıları açtığını tablodan okuyabilmek.
- Ana kavram: Aboneliğin kapsamı.
- Görsel mekanizma: Satırlar paket, sütunlar kapıdır; açılan her kapı bir işaret alır.
- Günlük örnek: Spor salonuna bir kez üye olunur; her alete ayrı bilet kesilmez.
- Benzetmenin sınırı: Salonda alet kullanımı sayılmaz. Burada her kapı aynı kullanım hakkından yer.
- Bilimsel sınır: Fiyatlar 31.12.2026 tarihinde resmî sayfalardan okundu; dolar cinsindendir, vergi dahil değildir. Paket içerikleri sık değişir.
- Çıkarım: Kapı başına değil, hesap başına ödersiniz.
- Kaynak: [Claude fiyatları](https://claude.com/pricing) · [ChatGPT ve Codex fiyatları](https://learn.chatgpt.com/docs/pricing) · [Copilot paketleri](https://github.com/features/copilot/plans)

## 112. Claude: sıfırdan iki yüz dolara dört basamak
- Öğrenme hedefi: Claude’un bireysel paketlerini fiyat ve kullanım farkıyla sıralayabilmek.
- Ana kavram: Abonelik basamakları.
- Görsel mekanizma: Dört kart soldan sağa açılır; altta haftalık kullanım çubuğu büyür.
- Günlük örnek: Açık büfede tabağınız bir kerede dolar; ikincisi için sıraya girersiniz.
- Benzetmenin sınırı: Büfede kaç tabak yediğinizi görürsünüz. Burada uzun belge ve büyük model hakkı daha hızlı tüketir.
- Bilimsel sınır: Fiyatlar 31.12.2026 tarihinde resmî sayfalardan okundu; dolar cinsindendir, vergi dahil değildir. Yıllık Pro 200 doları peşin ister. Ultra’da beş saatlik sınır doğrulanmış hesaplarda yoktur.
- Çıkarım: Claude Code için başlangıç basamağı Pro’dur.
- Kaynak: [Claude fiyatları](https://claude.com/pricing)

## 113. ChatGPT: Codex’in açıldığı basamak
- Öğrenme hedefi: ChatGPT paketlerini ve Codex’in hangisinde bütünüyle açıldığını söyleyebilmek.
- Ana kavram: Paket ve araç kapsamı.
- Görsel mekanizma: Dört kart açılır; Codex’in kapıları Plus’ta yanar.
- Günlük örnek: Mahalle bakkalına kamyonla gidilmez.
- Benzetmenin sınırı: Kamyon boş da gitse yakıt yakar. Kullanılmayan paket de her ay aynı parayı çeker.
- Bilimsel sınır: Fiyatlar 31.12.2026 tarihinde resmî sayfalardan okundu; dolar cinsindendir, vergi dahil değildir. Ücretsiz ve Go paketlerinde Codex kademeli açılmaktadır.
- Çıkarım: Codex için başlangıç basamağı Plus’tır.
- Kaynak: [ChatGPT ve Codex fiyatları](https://learn.chatgpt.com/docs/pricing)

## 114. Google ve GitHub’ın basamakları
- Öğrenme hedefi: Google AI ve GitHub Copilot paketlerini fiyatı ve asıl kullanım yeriyle ayırt edebilmek.
- Ana kavram: Ortama uyan sağlayıcı.
- Görsel mekanizma: Üstte Google, altta Copilot; sonunda her birinin rahat ettiği iş yeri belirir.
- Günlük örnek: Şarj aletini, elinizdeki telefonun girişine göre alırsınız.
- Benzetmenin sınırı: Giriş tutmazsa alet çalışmaz. Burada her araç her belgeyle çalışır, yalnız biri daha az adım ister.
- Bilimsel sınır: Fiyatlar 31.12.2026 tarihinde resmî sayfalardan okundu; dolar cinsindendir, vergi dahil değildir. Google paketleri her ülkede aynı kapsamda değildir; dolar fiyatları ABD içindir.
- Çıkarım: Belgeniz neredeyse, aracınız oraya yakın olsun.
- Kaynak: [Google AI paketleri](https://gemini.google/subscriptions/) · [Antigravity fiyatları](https://antigravity.google/pricing) · [Copilot paketleri](https://github.com/features/copilot/plans)

## 115. Büyük paket ucuz değildir, yalnızca büyüktür
- Öğrenme hedefi: Paketin fiyatını gerçekten kullanılan miktara bölebilmek.
- Ana kavram: Kullanıma göre birim fiyat.
- Görsel mekanizma: 1 taş 10 sent. Yığının boyu ödenen para, bakır bölüm gerçekten kullanılan paydır.
- Formül: `u=\frac{F}{\min(k,\,g)}` · semboller: `u` bir Pro’luk kullanımın bedeli; `F` paketin aylık fiyatı; `k` paketin kullanım katı; `g` size gereken kullanım
- Günlük örnek: Yarısı çöpe giden büyük boy şampuan, küçüğünden pahalıya gelir.
- Benzetmenin sınırı: Şampuan gelecek aya kalır. Kullanılmayan haftalık hak kalmaz.
- Bilimsel sınır: Fiyatlar 31.12.2026 tarihinde resmî sayfalardan okundu; dolar cinsindendir, vergi dahil değildir. Karşılaştırma haftalık kullanıma göredir; beş saatlik sınırlar ve ek özellikler paketten pakete değişir.
- Çıkarım: Sınıra gerçekten takılmadan yükseltmeyin.
- Kaynak: [Claude fiyatları](https://claude.com/pricing)

## 116. On kişilik ekibin aylık faturası
- Öğrenme hedefi: Koltuk fiyatından ekip bütçesi çıkarıp yıllık sözün bedelini tartabilmek.
- Ana kavram: Koltuk başına fiyat ve yıllık bağlılık.
- Görsel mekanizma: 1 taş 25 sent. Üç yığın üç ekip paketinin on kişilik aylık bedelidir.
- Formül: `T=n\cdot f\cdot m` · semboller: `T` ödenen toplam (dolar); `n` kişi sayısı; `f` koltuk başına aylık fiyat; `m` ay sayısı
- Günlük örnek: Şirket evrakını eve taşımazsınız; kişisel hesapla kurum işi yapmak da ona benzer.
- Benzetmenin sınırı: Evrakın nerede olduğunu görürsünüz. Kişisel hesaba yazılanı ise kurum göremez ve geri alamaz.
- Bilimsel sınır: Fiyatlar 31.12.2026 tarihinde resmî sayfalardan okundu; dolar cinsindendir, vergi dahil değildir. Standart koltuklar karşılaştırıldı. Copilot Business geliştirme odaklıdır; ötekilerle aynı ürün değildir.
- Çıkarım: Kurum işi, kurum hesabıyla yapılır.
- Kaynak: [Claude fiyatları](https://claude.com/pricing) · [ChatGPT ve Codex fiyatları](https://learn.chatgpt.com/docs/pricing) · [Copilot paket belgesi](https://docs.github.com/en/copilot/get-started/plans)

## 117. Kime hangi paket?
- Öğrenme hedefi: Kullanım sıklığına ve veri türüne göre başlangıç paketini seçebilmek.
- Ana kavram: En küçük yeterli paket.
- Görsel mekanizma: Üç kişi, üç kullanım; her birinin karşısına en küçük yeterli paket gelir.
- Günlük örnek: Herkese aynı beden ceket alınmaz; önce ölçü alınır.
- Benzetmenin sınırı: Beden kolay değişmez. Kullanım ise değişir; paketi üç ayda bir yeniden tartın.
- Bilimsel sınır: Fiyatlar 31.12.2026 tarihinde resmî sayfalardan okundu; dolar cinsindendir, vergi dahil değildir. Öneriler genel bir başlangıçtır; kurumunuzun satın alma ve veri kuralları önce gelir.
- Çıkarım: En küçük yeten paket, bir ay deneme.
- Kaynak: [Claude fiyatları](https://claude.com/pricing) · [ChatGPT ve Codex fiyatları](https://learn.chatgpt.com/docs/pricing)

## 118. İlk yirmi dakika
- Öğrenme hedefi: Kurulumdan sonraki ilk oturumu güvenli bir sırayla yapabilmek.
- Ana kavram: Güvenli başlangıç listesi.
- Görsel mekanizma: Dokuz satırlık liste üç zaman diliminde işaretlenir.
- Günlük örnek: Deneme üyeliğinin bittiği günü takvime yazmayan, bir yıllık dergi okur.
- Benzetmenin sınırı: Dergi postayla gelince hatırlarsınız. Abonelik sessizce yenilenir.
- Bilimsel sınır: Süreler tahminidir. Kurum hesabında bu adımların bir bölümünü bilgi işlem yapar.
- Çıkarım: Güvenlik, deneme, takvim.
- Kaynak: [Claude indirme](https://claude.com/download) · [ChatGPT masaüstü](https://learn.chatgpt.com/docs/app)

## 119. Dört kapı, aynı model
- Öğrenme hedefi: Sohbet, masaüstü, IDE ve komut satırı arasında işe göre seçim yapabilmek.
- Ana kavram: Çalışma yüzeyleri.
- Görsel mekanizma: Tek çekirdeğe açılan dört iç içe açıklık. Işık hepsinde aynıdır; açıklığın derinliği ve döşeli payı, dokunabildiği yeri gösterir.
- Günlük örnek: Aynı bankaya şubeden, telefondan ve bilgisayardan girersiniz; her birinde yapabildikleriniz farklıdır.
- Benzetmenin sınırı: Bankanın sınırlarını banka koyar. Burada klasör iznini ve kipi siz seçersiniz.
- Bilimsel sınır: Yüzeyler giderek birbirine benziyor; bazı sohbetler de dosya açabilir. Kendi sürümünüzün iznine bakın.
- Çıkarım: Aracı ünüyle değil, dokunabildiği yerle seçin.
- Kaynak: [Claude Code belgeleri](https://code.claude.com/docs/en/desktop)

## 120. Sohbet mi, proje mi?
- Öğrenme hedefi: Tek seferlik iş ile süren işi ayırıp uygun ortamı seçebilmek.
- Ana kavram: Düz sohbet ve proje alanı.
- Görsel mekanizma: Her küre bir sohbet, belge ya da çıktıdır; proje alanı hepsini bir çember içinde toplar.
- Günlük örnek: Bir akşam yemeği için alışveriş poşeti yeter; düğün hazırlığı için dosya açarsınız.
- Benzetmenin sınırı: Dosyada aradığınızı siz bulursunuz. Projede ilgili parçayı sistem seçer; bazen yanlış parçayı seçer.
- Bilimsel sınır: ChatGPT ve Claude’da proje özellikleri vardır; kapsamı plana ve tarihe göre değişir.
- Çıkarım: Tek seferlik soruya sohbet, süren işe proje.
- Kaynak: [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) · [Claude Projects](https://support.claude.com/en/articles/9517075-what-are-projects)

## 121. Masaüstü uygulamasını kurmadan önce üç seçim
- Öğrenme hedefi: Masaüstü uygulamasında bölüm, klasör ve izin kipi seçimini doğru sırayla yapabilmek.
- Ana kavram: Masaüstü ajan arayüzü.
- Görsel mekanizma: Pencere kendi kendine oynar: önce bölüm seçilir, sonra klasör, sonra izin kipi; istek en sonda yazılır.
- Günlük örnek: Eve usta gelince önce hangi odada çalışacağını gösterir, sonra işi anlatırsınız.
- Benzetmenin sınırı: Usta kapalı kapıyı açmaz. Uygulama ise seçtiğiniz klasörün içindeki her dosyayı okuyabilir.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Bölümler aboneliğe ve kurum ayarına göre değişir.
- Çıkarım: Önce yer, sonra yetki, en son istek.
- Kaynak: [Masaüstü](https://code.claude.com/docs/en/desktop)

## 122. Kapağı kapatınca iş durur mu?
- Öğrenme hedefi: Yerel ve bulut oturumunun dosya, süreklilik ve gizlilik farkını söyleyebilmek.
- Ana kavram: Çalışma ortamı.
- Görsel mekanizma: İki pencere aynı işi yürütür. Bilgisayarın kapağı kapanınca soldaki çubuk durur, sağdaki dolmayı sürdürür.
- Günlük örnek: Çamaşırı evde yıkarsanız elektrik kesilince durur; kuru temizleyicide sürer ama elbiseniz artık dükkândadır.
- Benzetmenin sınırı: Elbiseyi geri alınca dükkânda kalmaz. Verinin ne kadar saklandığını ise sözleşme belirler.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Yerel oturumda da yazdığınız metin ve okunan parçalar modele gider.
- Çıkarım: Süreklilik için bulut, gizlilik için önce kurumun kuralı.
- Kaynak: [Oturum ortamları](https://code.claude.com/docs/en/desktop)

## 123. İki iş, iki oturum
- Öğrenme hedefi: Masaüstü uygulamasında bağımsız iki işi birbirine karıştırmadan yürütebilmek.
- Ana kavram: Koşut oturum ve ayrı çalışma kopyası.
- Görsel mekanizma: Pencere ikiye bölünür; her yarı ayrı bir konuşma, ayrı bir bağlamdır.
- Günlük örnek: İki dosyayı aynı klasöre karıştırarak koyarsanız akşam hangisinin hangi işe ait olduğunu ararsınız.
- Benzetmenin sınırı: Kâğıtlar karışınca görürsünüz. Karışmış bağlam ise yalnız tuhaf bir cevap olarak belirir.
- Bilimsel sınır: Worktree için klasörün bir Git deposu olması gerekir. Kısayollar Windows içindir.
- Çıkarım: Her işe bir oturum, aynı dosyaya iki kopya.
- Kaynak: [Koşut oturumlar](https://code.claude.com/docs/en/desktop#work-in-parallel-with-sessions) · [Worktree](https://code.claude.com/docs/en/worktrees)

## 124. Siz gelmeden hazır olan özet
- Öğrenme hedefi: Yinelenen bir işi masaüstünde zamanlayıp kaçan çalışmaların nasıl davrandığını bilmek.
- Ana kavram: Yerel zamanlanmış görev.
- Görsel mekanizma: Takvimdeki her kutu bir gündür; görev uygulama açık ve bilgisayar uyanıkken çalışır.
- Günlük örnek: Fırıncı hamuru geceden kurar, ama sabah fırını açacak birinin orada olması gerekir.
- Benzetmenin sınırı: Fırın kapalıysa ekmek olmadığını görürsünüz. Çalışmayan görev ise sessizdir; “bugün çalıştı” satırı isteyin.
- Bilimsel sınır: Yerel görev bilgisayar kapalıyken çalışmaz. Kapalıyken de sürmesi gereken iş bulut görevidir ve kurum izni ister.
- Çıkarım: Önce elle çalıştırın, sonra saate bağlayın.
- Kaynak: [Masaüstünde zamanlanmış görev](https://code.claude.com/docs/en/desktop-scheduled-tasks) · [Codex zamanlanmış görevler](https://learn.chatgpt.com/docs/automations)

## 125. Ekranı kullanmak son çaredir
- Öğrenme hedefi: Ajanın bir uygulamaya hangi yoldan ulaşacağını ve ekran denetiminin sınırlarını bilmek.
- Ana kavram: Araç önceliği ve uygulama yetkisi.
- Görsel mekanizma: Dört basamak en kesin yoldan en genel yola iner; her basamak bir öncekinden yavaştır.
- Günlük örnek: Bir dairenin telefonu varken kapısına gidip camdan bakmazsınız.
- Benzetmenin sınırı: Camdan bakan yalnız bakar. Ekranı kullanan ajan tıklar ve yazar da.
- Bilimsel sınır: Ekran kullanımı plana, işletim sistemine ve kurum ayarına bağlıdır; her hesapta açık değildir.
- Çıkarım: Ekranı ancak başka yol yoksa verin.
- Kaynak: [Bilgisayar kullanımı](https://code.claude.com/docs/en/desktop#let-claude-use-your-computer)

## 126. Bir klasör, bir işin hafızası
- Öğrenme hedefi: Kaynak, çıktı ve denetim dosyalarını ayıran bir klasör kurabilmek.
- Ana kavram: Tek geçerli kaynak ve sürüm düzeni.
- Görsel mekanizma: Dağınık dört “son” sürüm arşive iner; tek onaylı dosya yerine oturur. Beş çekmece işin düzenidir.
- Günlük örnek: Evde tapu ile market fişi aynı çekmecede durmaz.
- Benzetmenin sınırı: Çekmeceyi kilitleyebilirsiniz. Klasör adı kilit değildir; yazma izni ayrıca kapatılmalıdır.
- Bilimsel sınır: Önerilen bir düzendir, bir ürünün zorunluluğu değildir. Örnek klasör: ornek-dosyalar/proje.
- Çıkarım: Dosya adı “son” demekle son olmaz. Tarih, sürüm ve onay yazar.
- Kaynak: [Codex ile çalışma düzeni](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex)

## 127. “Dikkatli ol” bir kural değildir
- Öğrenme hedefi: Bir ajanın uyup uymadığı denetlenebilecek kurallar yazabilmek.
- Ana kavram: Sınanabilir talimat.
- Görsel mekanizma: Solda dilekler, sağda kurallar satır satır yazılır; en sonda ikisi de damgalanır.
- Günlük örnek: Bakıcıya “iyi bak” demezsiniz; “saat birde bir kaşık şurup” dersiniz.
- Benzetmenin sınırı: Bakıcı garip bir durumda sizi arar. Ajanın ne zaman duracağını da dosyaya yazmanız gerekir.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Kural dosyası bir yönlendirmedir; engellemek için izin ve korumalı alan gerekir.
- Çıkarım: Sınayamadığınız kuralı yazmayın.
- Kaynak: ornek-dosyalar/proje/CLAUDE.md.

## 128. Dosyalarınızla aynı ekranda
- Öğrenme hedefi: Bir IDE’nin dört bölümünü tanıyıp küçük bir işi beş adımda başlatabilmek.
- Ana kavram: Çalışma ortamı (IDE).
- Görsel mekanizma: Taşlardan bir ekran: dosyalar, editör, terminal ve ajan paneli. Değişen satır renk değiştirir.
- Günlük örnek: Terzi provası gibi: iğneyle tutturulmuş hâlini görür, beğenince diktirirsiniz.
- Benzetmenin sınırı: Provada elbise üzerinizdedir. Burada değişiklik onlarca dosyada olabilir; hepsine tek tek bakmak gerekir.
- Bilimsel sınır: Ekran temsilîdir, ürün görüntüsü değildir. VS Code içinde Codex ve Claude Code eklentileri bulunur; kurumunuzun onayladığını kullanın.
- Çıkarım: Önce plan, sonra dar izin, sonra değişikliğe bakmak.
- Kaynak: [Claude Code](https://code.claude.com/docs/en/overview) · [Codex](https://developers.openai.com/blog/codex-as-a-platform)

## 129. Önce planı okuyun, sonra “başla” deyin
- Öğrenme hedefi: Plan kipinde ajanın önerisini okuyup değişiklikten önce düzeltebilmek.
- Ana kavram: Plan kipi.
- Görsel mekanizma: Plan belge olarak açılır. Üçüncü adıma not düşülünce satır değişir; onay ancak ondan sonra verilir.
- Günlük örnek: Mimarın çiziminde kapının yerini değiştirmek bir çizgi, inşaatta değiştirmek bir duvardır.
- Benzetmenin sınırı: Çizimi görünce evi gözünüzde canlandırırsınız. Plan ise güzel yazılmış ama eksik olabilir; her adımı kendi işinizle karşılaştırın.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Plan kipinde de okuma ve inceleme komutları çalışabilir.
- Çıkarım: En ucuz düzeltme, işe başlamadan yapılandır.
- Kaynak: [VS Code](https://code.claude.com/docs/en/vscode-extension) · [İzin kipleri](https://code.claude.com/docs/en/permission-modes)

## 130. “Şuraya bak” yerine satırı gösterin
- Öğrenme hedefi: Bir soruyu dosya ve satır aralığıyla sınırlayarak sorabilmek.
- Ana kavram: Kesin bağlam.
- Görsel mekanizma: Üç satır seçilir, kısayola basılır; seçim soruya küçük bir adres olarak eklenir.
- Günlük örnek: Doktora “bir yerim ağrıyor” değil, parmağınızla “burası” dersiniz.
- Benzetmenin sınırı: Doktor çevresini de yoklar. Çok dar seçerseniz ajan yan satırdaki önemli bilgiyi görmeyebilir.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Mac’te kısayol Option ve K’dir.
- Çıkarım: Dar soru, denetlenebilir cevap verir.
- Kaynak: [VS Code rehberi](https://code.claude.com/docs/en/vscode-extension)

## 131. Hatayı anlatmayın, gösterin
- Öğrenme hedefi: Terminaldeki bir hatayı kopyalamadan ajana bağlam olarak verebilmek.
- Ana kavram: Başvuru etiketi.
- Görsel mekanizma: Alt bölme terminal, yan bölme ajandır; etiket ikisini birbirine bağlar.
- Günlük örnek: Ustaya “araba ses çıkarıyor” demekle sesi dinletmek aynı şey değildir.
- Benzetmenin sınırı: Usta sesi duyar ve başka arızaları da sezer. Ajan yalnız terminalde yazanı okur.
- Bilimsel sınır: Yazım VS Code eklentisi içindir. Terminalde parola ya da kişisel veri varsa etiketi kullanmayın.
- Çıkarım: Önce nedeni isteyin, sonra düzeltmeyi.
- Kaynak: [VS Code eklentisi: bağlam ekleme](https://code.claude.com/docs/en/vs-code-guide#add-context-to-a-prompt)

## 132. Kimsenin dokunmadığı eski makro
- Öğrenme hedefi: Eski bir makroyu bozmadan anlamak, sınamak ve değiştirmek için güvenli sırayı bilmek.
- Ana kavram: Önce sınama, sonra değişiklik.
- Görsel mekanizma: Solda eski kod, sağda sınama sonuçları; değişiklikten önce ve sonra aynı üç sınama çalışır.
- Günlük örnek: Eski bir evde duvar yıkmadan önce hangisinin taşıyıcı olduğuna bakılır.
- Benzetmenin sınırı: Duvar yıkılınca ses çıkar. Bozulan makro ise aylarca yanlış toplam verebilir.
- Bilimsel sınır: Üç örnek kurgudur ve her durumu kapsamaz. Asıl dosyanın kopyasında çalışın.
- Çıkarım: Anlattırın, sınayın, değiştirin, yeniden sınayın.
- Kaynak: [Eski kodu anlamak ve sınamak](https://code.claude.com/docs/en/common-workflows)

## 133. Kabul etmeden önce iki satırı okuyun
- Öğrenme hedefi: Önerilen değişiklikleri tek tek okuyup kabul ya da reddedebilmek.
- Ana kavram: Değişiklik incelemesi.
- Görsel mekanizma: İki öneri yan yana durur; eskisi üstü çizili, yenisi bakırdır. Biri kabul, biri ret damgası alır.
- Günlük örnek: Noterde imzadan önce yalnız değişen maddeyi değil, silinen maddeyi de okursunuz.
- Benzetmenin sınırı: Noter size sorar: “Okudunuz mu?” Ekrandaki kabul düğmesi sormaz.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Tek tek kabul, dosya düzenleme önerilerinde bulunur; komutların etkisini göstermez.
- Çıkarım: Yeşile basmak okumak değildir: silinen satıra da bakın.
- Kaynak: [VS Code](https://code.claude.com/docs/en/vscode-extension)

## 134. Düzeltmeyi satırın üstüne yazın
- Öğrenme hedefi: Değişiklik görünümünde birden çok düzeltmeyi doğru satıra bağlayıp tek seferde gönderebilmek.
- Ana kavram: Satır yorumuyla inceleme.
- Görsel mekanizma: Her yorum bir satıra iğnelenir; hepsi birlikte gönderilince yeni bir fark oluşur.
- Günlük örnek: Öğretmen düzeltmeyi kâğıdın arkasına değil, yanlış sözcüğün üstüne yazar.
- Benzetmenin sınırı: Öğrenci kırmızıyı görünce nedenini sorabilir. Ajan sormadan kabul eder; notunuz yanlışsa yanlış uygulanır.
- Bilimsel sınır: Adlar masaüstü uygulamasındaki Code bölümüne aittir ve sürümle değişebilir.
- Çıkarım: Üç not yazdıysanız üç değişiklik sayın.
- Kaynak: [Fark görünümünde yorum](https://code.claude.com/docs/en/desktop#review-changes-with-diff-view)

## 135. Aynı iş, dört ayrı serbestlik
- Öğrenme hedefi: İzin kiplerinin neyi sormadan yaptığını ayırıp işe göre seçebilmek.
- Ana kavram: İzin kipi.
- Görsel mekanizma: On iki adım dört kez dizilir. Kare rengi kimin karar verdiğini gösterir: ajan, siz, hiç kimse ya da denetçi model.
- Günlük örnek: Yeni başlayan stajyere her imzayı sorarsınız; on yıllık memura yalnız önemli olanı.
- Benzetmenin sınırı: Memura güveniniz yıllar içinde oluşur. Kip ise tek tuşla değişir ve bir önceki işten açık kalmış olabilir.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Belgeye göre yeni sürümlerde terminal ve VS Code Auto kipiyle açılır; başlamadan kipe bakın. Ayrıca kapsamlı biçimde izin atlayan bir kip vardır, yalnız yalıtılmış makineler içindir.
- Çıkarım: İşe başlamadan önce ekranın altındaki kip adını okuyun.
- Kaynak: [İzin kipleri](https://code.claude.com/docs/en/permission-modes)

## 136. Geri almanın da bir sınırı var
- Öğrenme hedefi: Geri sarma ile neyin kurtarılıp neyin kurtarılamayacağını söyleyebilmek.
- Ana kavram: Denetim noktası.
- Görsel mekanizma: İş bir rayda ilerler; yanlış adımdan sonra ray geriye sarar. Altta iki kutu: geri gelenler ve gelmeyenler.
- Günlük örnek: Yazdığınız mektubu silebilirsiniz; postaya verdiğinizi silemezsiniz.
- Benzetmenin sınırı: Postaya vermek ayrı bir harekettir. Ajanda yazmak ile göndermek aynı akışın içinde olabilir.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Belgeye göre son 100 denetim noktası tutulur ve bu özellik sürüm denetiminin yerini tutmaz.
- Çıkarım: Geri alınamayan adımdan önce durun.
- Kaynak: [Denetim noktaları](https://code.claude.com/docs/en/checkpointing)

## 137. Komut satırında ilk oturum
- Öğrenme hedefi: Komut satırında klasöre girip plan isteyerek ilk işi güvenle tamamlayabilmek.
- Ana kavram: Komut satırı ajanı.
- Görsel mekanizma: Terminal satır satır oynar: klasör, istek, plan, onay, sonuç, denetim.
- Günlük örnek: Taksiye binince önce semti söyler, yolu sorar, sonra kemerinizi bağlarsınız.
- Benzetmenin sınırı: Taksi yanlış yola girince camdan görürsünüz. Terminalde nerede olduğunuzu ancak klasör adı söyler.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Akış kısaltıldı; izin sorusunun metni sürüme göre değişir.
- Çıkarım: Klasör, plan, onay, denetim: sıra hiç değişmez.
- Kaynak: ornek-dosyalar/proje.

## 138. Altı komut işin çoğunu görür
- Öğrenme hedefi: Altı temel komutu ne zaman kullanacağını bilerek seçebilmek.
- Ana kavram: Oturum komutları.
- Görsel mekanizma: Altı kart ikişer ikişer yazılır: yardım ve model, bağlam ve özet, temizlik ve geri alma.
- Günlük örnek: Arabada direksiyonu her an, el frenini, camı ve klimayı gerektiğinde kullanırsınız.
- Benzetmenin sınırı: Arabanın düğmeleri yıllarca aynı yerde kalır. Bu komutlar sürümle değişebilir; /help her zaman günceldir.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Komut açıklamaları kısaltılarak çevrildi.
- Çıkarım: Ezberleyecekseniz yalnız birini: /help.
- Kaynak: [Komutlar](https://code.claude.com/docs/en/commands)

## 139. Akışı bozmayan altı kısayol
- Öğrenme hedefi: Komut satırında işi durdurmadan dosya gösterebilmek, komut çalıştırabilmek ve yan soru sorabilmek.
- Ana kavram: Etkileşim kısayolları.
- Görsel mekanizma: Altı kart, altı tuş; her çift bir ihtiyaca karşılık gelir: göstermek, yön vermek, dönmek.
- Günlük örnek: İyi bir aşçı bıçağı bırakmadan ocağın altını kısar.
- Benzetmenin sınırı: Aşçının eli kısar kısmaz ateş azalır. Durdurulan ajanın yaptığı değişiklik ise dosyada kalmıştır.
- Bilimsel sınır: Kısayollar Claude Code içindir. ! ile çalışan komut gerçekten çalışır; sormaz.
- Çıkarım: Yanlış gittiğini görünce bitmesini beklemeyin: Esc.
- Kaynak: [Etkileşimli kip](https://code.claude.com/docs/en/interactive-mode) · [Komutlar](https://code.claude.com/docs/en/commands)

## 140. Ekran görüntüsünden tabloya
- Öğrenme hedefi: Bir görüntüyü yapıştırıp tabloya çevirtmek ve okuma hatasını toplamla yakalamak.
- Ana kavram: Görüntü girdisi ve toplam denetimi.
- Görsel mekanizma: Solda yapıştırılan görüntü, sağda çıkan tablo; alttaki toplam ikisini karşılaştırır.
- Günlük örnek: Eczacı el yazısını okur, emin olmadığı ilacı ise doktora sorar.
- Benzetmenin sınırı: Eczacı tereddüdünü bilir. Model yanlış okuduğu rakamı da aynı güvenle yazar.
- Bilimsel sınır: Tutarlar kurgudur. Toplam tutsa bile iki hata birbirini götürebilir; önemli tabloda satırlara da bakın.
- Çıkarım: Görüntüden gelen sayı, toplamı tutana kadar taslaktır.
- Kaynak: [Görüntülerle çalışma](https://code.claude.com/docs/en/common-workflows#work-with-images)

## 141. Özetlemek başka, temizlemek başka
- Öğrenme hedefi: Bağlam dolunca özetleme ile temizleme arasında doğru seçimi yapabilmek.
- Ana kavram: Bağlam yönetimi.
- Görsel mekanizma: İki yüz kare bağlam penceresidir. Özetleyince kareler azalır, temizleyince yalnız kurallar kalır.
- Günlük örnek: Toplantı uzayınca tahtayı özetleyip silersiniz; yeni toplantıda ise tahta baştan boştur.
- Benzetmenin sınırı: Tahtadan silineni katılanlar hatırlar. Özetten düşen ayrıntıyı model hatırlamaz.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Yüzdeler kurgudur.
- Çıkarım: Aynı iş: özetleyin. Yeni iş: temizleyin.
- Kaynak: [Komutlar](https://code.claude.com/docs/en/commands)

## 142. Hangi komuta “evet” dersiniz?
- Öğrenme hedefi: Bir komutun okuyan, yazan, silen ya da gönderen türden olduğunu ayırt edebilmek.
- Ana kavram: Etki alanı.
- Görsel mekanizma: Dört istek sırayla gelir, salon karar verir; damga ardından basılır.
- Günlük örnek: Çocuk “bakabilir miyim?” derse evet, “kesebilir miyim?” derse önce neyi diye sorarsınız.
- Benzetmenin sınırı: Çocuğun elindeki makası görürsünüz. Komutun içindeki silme sözü uzun bir satırın ortasında saklı kalabilir.
- Bilimsel sınır: Dört komut örnektir. Zararsız görünen bir komut başka bir komutu da çalıştırabilir.
- Çıkarım: Oku, yaz, sil, gönder: hangisi olduğunu bilmiyorsanız evet demeyin.
- Kaynak: Kurgu istekler.

## 143. Bir kez kurun, her ay çalıştırın
- Öğrenme hedefi: Tekrarlanan bir işin kayıtlı komutla neden daha denetlenebilir olduğunu açıklayabilmek.
- Ana kavram: Tekrarlanabilir betik.
- Görsel mekanizma: Aynı cam çizgi iki ayın dosyasını işler. 1 taş 1 TL; her satır bir kayıttır.
- Günlük örnek: Çamaşır makinesinin programı gibi: bir kez seçersiniz, her hafta aynı düğmeye basarsınız.
- Benzetmenin sınırı: Makine yanlış programı da sadakatle uygular. Betik de öyle; önce ne yaptığını anlayın.
- Bilimsel sınır: Betik ve kayıtlar kurgudur; çıktılar gerçekten çalıştırılmıştır. Yapay zekâ betiği yazıp açıklayabilir, hesabı Python yapar.
- Çıkarım: Bir kez yapacaksanız sohbet, her ay yapacaksanız betik.
- Kaynak: ornek-dosyalar/proje/rapor.py. · [Python csv](https://docs.python.org/3/library/csv.html) · [Claude Code başlangıç](https://code.claude.com/docs/en/quickstart)

## 144. Yazılı kural başka, kilit başka
- Öğrenme hedefi: Talimat dosyası ile teknik izin arasındaki farkı söyleyebilmek.
- Ana kavram: AGENTS.md / CLAUDE.md, korumalı alan ve onay.
- Görsel mekanizma: Kural ince bir ışık çizgisidir, ajan içinden geçer. Kilit aynı yerde duran katı bir düzlemdir, durdurur. Açıklık her istekte ayrı onay bekler.
- Günlük örnek: “Lütfen dokunmayın” yazısı ile müze camı aynı şey değildir.
- Benzetmenin sınırı: Camın yerini görürsünüz. Yazılımdaki sınır görünmez; ayarı açıp kontrol etmeniz gerekir.
- Bilimsel sınır: Korumalı alanın kapsamı ürüne göre değişir ve tek başına tam güvenlik sağlamaz. “Tam erişim” bir kalite ayarı değildir.
- Çıkarım: Kuralı dosyaya yazın, sınırı sisteme koydurun, onayı elinizde tutun.
- Kaynak: [Codex korumalı alan](https://learn.chatgpt.com/docs/sandboxing) · [Claude Code korumalı alan](https://code.claude.com/docs/en/sandboxing)

## 145. Rica değil, kilit: kanca
- Öğrenme hedefi: Bir kuralı modele hatırlatmak yerine programa uygulatmanın farkını ve sınırını bilmek.
- Ana kavram: Araç öncesi kanca.
- Görsel mekanizma: Ajanın isteği ile dosya arasında küçük bir betik durur; koşul tutmazsa kapı açılmaz.
- Günlük örnek: “Lütfen basmayınız” yazısıyla kilitli kapak aynı düğmeyi başka türlü korur.
- Benzetmenin sınırı: Kilitli kapağı herkes görür. Kancayı kurmamış bir meslektaşınız korunmadığını bilmez; ayarı birlikte saklayın.
- Bilimsel sınır: Dosya adları kurgudur. Yanlış yazılmış bir kanca hiçbir şeyi durdurmayabilir; kurunca deneyin.
- Çıkarım: Unutulmaması gereken kuralı modele değil, programa verin.
- Kaynak: [Kancalar](https://code.claude.com/docs/en/hooks-guide)

## 146. Soru sormadan çalışan kip
- Öğrenme hedefi: Etkileşimsiz çalıştırmanın ne zaman uygun olduğunu ve neden kontrol betiği gerektirdiğini söyleyebilmek.
- Ana kavram: Etkileşimsiz kullanım.
- Görsel mekanizma: Dosya borudan girer, ajan tek seferde çalışır, sonuç dosyaya düşer; ardından ayrı bir kontrol geçer.
- Günlük örnek: Zamanlayıcılı fırın siz uyurken pişirir; ama yanında otomatik kapanan bir sigorta ister.
- Benzetmenin sınırı: Fırının sigortası hazır gelir. Buradaki sigortayı, yani kontrol betiğini siz yazarsınız.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Windows PowerShell’de cat, Get-Content’in kısa adıdır.
- Çıkarım: İnsan aradan çıkıyorsa yerine bir kontrol koyun.
- Kaynak: [Etkileşimsiz kullanım](https://code.claude.com/docs/en/headless)

## 147. Kırk dosya, tek satır
- Öğrenme hedefi: Aynı küçük işi çok sayıda dosyaya, önce örnekle sınayıp sonra sınır koyarak uygulayabilmek.
- Ana kavram: Döngüyle toplu çalıştırma.
- Görsel mekanizma: Kırk kare kırk dosyadır; önce üçü, sonra kalanı işlenir, belirsizler ayrılır.
- Günlük örnek: Boyacı bütün duvara başlamadan önce köşede küçük bir kare dener.
- Benzetmenin sınırı: Boya her yerde aynı kurur. Model ise dördüncü dosyada ilk üçünde görmediğiniz bir şeyle karşılaşabilir.
- Bilimsel sınır: Sayılar kurgudur. Gerçek mesajlarda kişisel veri vardır; önce kimlik gizleme ve kurum izni gerekir.
- Çıkarım: Üç dosyada okumadan kırk dosyada çalıştırmayın.
- Kaynak: [Etkileşimsiz çalıştırma](https://code.claude.com/docs/en/headless) · [Codex: codex exec](https://learn.chatgpt.com/docs/non-interactive-mode)

## 148. Üçüncü kez anlatıyorsanız yazın
- Öğrenme hedefi: Tekrarlanan bir işi beceri dosyasına dönüştürebilmek.
- Ana kavram: Beceri (skill) yazımı.
- Görsel mekanizma: Başlık satırı ne zaman kullanılacağını, altındaki maddeler nasıl yapılacağını söyler; komut tek sözcüğe iner.
- Günlük örnek: Büyükannenin tarifi deftere geçince börek herkesin elinden aynı çıkar.
- Benzetmenin sınırı: Tarif “göz kararı” diyebilir. Beceri dosyasında göz kararı diye bir ölçü yoktur.
- Bilimsel sınır: Örnek araç Claude Code; başka araçlarda adlar ve kısayollar değişir. Beceri yetki vermez; dosyaya yazılan yasak da tek başına engel değildir.
- Çıkarım: Yöntemi sohbette değil, dosyada saklayın.
- Kaynak: [Beceriler](https://code.claude.com/docs/en/skills)

## 149. Dört sözcük, dört ayrı iş
- Öğrenme hedefi: Araç, beceri, MCP ve ajan sözcüklerini birer cümleyle tanımlayabilmek.
- Ana kavram: Ajan altyapısının parçaları.
- Görsel mekanizma: Tek blok bir eylemi, altı basamak yöntemi, cam köprü bağlantıyı, ışıklı küre yürütücüyü gösterir.
- Günlük örnek: Mutfakta bıçak araçtır, tarif beceridir, priz bağlantıdır, aşçı da ajandır.
- Benzetmenin sınırı: Aşçı yemeğin kötü olduğunu tadınca anlar. Ajan, siz ölçüt koymazsanız anlamaz.
- Bilimsel sınır: Adlar ürünlere göre değişebilir. MCP bağlantısı güven garantisi değildir; bağlanan sistemin yetkisi ayrıca sınırlanır.
- Çıkarım: Araç yapar, beceri anlatır, MCP bağlar, ajan yürütür.
- Kaynak: [MCP](https://modelcontextprotocol.io/docs/2026-07-28/getting-started/intro) · [Claude Code özellikleri](https://code.claude.com/docs/en/features-overview)

## 150. Model istemez, form doldurur
- Öğrenme hedefi: Araç çağrısında modelin, programın ve sizin rolünüzü ayırabilmek.
- Ana kavram: Araç çağrısı.
- Görsel mekanizma: Model bir form uzatır, program okur ve hesaplar, sonuç geri döner. Taş üç istasyon arasında gider gelir.
- Günlük örnek: Lokantada garson yemeği pişirmez; siparişi yazar, mutfağa verir, tabağı getirir.
- Benzetmenin sınırı: Garson mutfağın kapalı olduğunu size söyler. Model, araç bozukken sonucu uydurabilir; sonucun araçtan geldiğini kontrol edin.
- Bilimsel sınır: Akış sadeleştirildi. Gerçek araçlarda yetki, hata iletisi ve zaman aşımı da bulunur.
- Çıkarım: Sayıyı gördüğünüzde sorun: hesapladı mı, tahmin mi etti?
- Kaynak: ornek-dosyalar/talepler.csv. · [Claude araç kullanımı](https://docs.claude.com/en/docs/agents-and-tools/tool-use/overview) · [MCP](https://modelcontextprotocol.io/)

## 151. Dene, bak, düzelt
- Öğrenme hedefi: Ajan döngüsünün neden işe yaradığını ve ne zaman durdurulması gerektiğini söyleyebilmek.
- Ana kavram: Ajan döngüsü.
- Görsel mekanizma: Dört duraklı bir halka: planla, yap, bak, düzelt. Her turda başarı sütunu yükselir, kazanç küçülür.
- Formül: `P_n=1-(1-p)^n` · semboller: `p` tek denemenin başarısı: 0,60; `n` deneme sayısı; `1-p` tek denemenin başarısızlığı; `P_n` n denemede en az bir başarı
- Günlük örnek: Çorbanın tuzuna bakarsınız, eklersiniz, yine bakarsınız. Onuncu bakışta çorba soğur.
- Benzetmenin sınırı: Dilinize güvenirsiniz. Ajan sonucu yanlış ölçüyorsa her turda yanlış yöne düzeltir.
- Bilimsel sınır: Denemeler bağımsız ve kontrol kusursuz varsayıldı. Kontrol yanılıyorsa tekrar yardım etmez.
- Çıkarım: İyi ajan çok deneyen değil, nerede duracağı belli olandır.
- Kaynak: src/yeni-hesap.ts. · [Yao vd., 2022](https://arxiv.org/abs/2210.03629)

## 152. İşi bölmek ne zaman işe yarar?
- Öğrenme hedefi: Bir işi yardımcı ajanlara bölmenin yararlı ve zararlı olduğu durumları ayırabilmek.
- Ana kavram: Alt ajan.
- Görsel mekanizma: Tek nehir üç kola ayrılır; her kol kendi yatağında akar, sonunda yalnız özetleri birleşir.
- Günlük örnek: Üç arşiv odasını üç kişi tarar; ama tek bir mektubu üç kişi yazarsa ortaya yamalı bohça çıkar.
- Benzetmenin sınırı: Üç kişi koridorda karşılaşıp konuşur. Yardımcı ajanların buluştuğu tek yer ana konuşmadır.
- Bilimsel sınır: Özetin atladığı ayrıntı ana konuşmaya hiç ulaşmaz; önemli iddiada kaynağa dönülür.
- Çıkarım: Bağımsız işi bölün, bağlı işi bölmeyin.
- Kaynak: [Alt ajanlar](https://code.claude.com/docs/en/sub-agents)

## 153. Takıldığınızda dört soru
- Öğrenme hedefi: Sık görülen dört takılmayı belirtisinden tanıyıp doğru çareyi uygulayabilmek.
- Ana kavram: Sorun giderme.
- Görsel mekanizma: Dört belirti, dört neden, dört çare satır satır eşleşir.
- Günlük örnek: Televizyon açılmazsa önce fişe bakarsınız, tamirciyi sonra ararsınız.
- Benzetmenin sınırı: Fiş ya takılıdır ya değil. Burada iki neden birden olabilir; teker teker eleyin.
- Bilimsel sınır: En yaygın dört durum seçildi; ağ kesintisi ve kullanım sınırı gibi başka nedenler de vardır.
- Çıkarım: Önce yer, sonra döngü, sonra bağlam, en son kanıt.
- Kaynak: Ders ekibinin seçimi.

## 154. “Yaptım” bir kanıt değildir
- Öğrenme hedefi: Bir değişikliği önceki hâliyle karşılaştırarak denetleyebilmek.
- Ana kavram: Fark (diff) ve sürüm geçmişi.
- Görsel mekanizma: İki sayfa üst üste gelir; yalnızca değişen satırlar yükselir.
- Günlük örnek: Tamirci “hallettim” deyince değişen parçayı görmek istersiniz.
- Benzetmenin sınırı: Parça elinize gelir. Dosyada değişen bir rakam ise yan yana koymadan göze çarpmaz.
- Bilimsel sınır: Örnek kurgudur. Commit yerel kayıttır; push dışarı aktarımdır ve ayrı izin ister. Hassas belgeler uzak depoya konmaz.
- Çıkarım: Söz yerine fark isteyin: ne silindi, ne eklendi, kaynak aynı mı?
- Kaynak: [git diff](https://git-scm.com/docs/git-diff) · [git status](https://git-scm.com/docs/git-status)

## 155. Biri yazsın, öteki denetlesin
- Öğrenme hedefi: İki komut satırı aracının karşılıklarını bilmek ve birini öbürünün işini denetlemek için kullanabilmek.
- Ana kavram: Karşılıklı denetim.
- Görsel mekanizma: İki sütun iki araçtır; aynı satırdaki komutlar aynı işi görür.
- Günlük örnek: Muhasebede ödemeyi hazırlayan ile onaylayan aynı kişi olmaz.
- Benzetmenin sınırı: İki memur ayrı eğitim almıştır. İki model benzer metinlerle eğitilmiş olabilir ve aynı yerde yanılabilir.
- Bilimsel sınır: Komut adları 28.12.2026 belgelerindendir ve değişebilir. İki ürünün ücreti ve veri koşulları ayrıdır.
- Çıkarım: Yazan araç kendi işini onaylamasın.
- Kaynak: [Codex CLI komutları](https://learn.chatgpt.com/docs/developer-commands) · [Claude Code komutları](https://code.claude.com/docs/en/commands)

## 156. Sohbet biter, iş kalır
- Öğrenme hedefi: Yeni oturumun kaldığı yerden devam etmesini sağlayan bir durum notu yazabilmek.
- Ana kavram: Kalıcı durum dosyası.
- Görsel mekanizma: İlk oturum dağılır; taşları gider ama durum notu yerinde kalır. İkinci oturum onun üstünde kurulur.
- Günlük örnek: Hastanede nöbet değişirken hemşire hastayı baştan muayene etmez; devir defterini okur.
- Benzetmenin sınırı: Hemşire arkadaşını arayıp sorabilir. Yeni oturum eskisini soramaz; notta yoksa bilmez.
- Bilimsel sınır: Not kotayı sıfırlamaz ve sohbetin tamamını geri getirmez. Örnek: ornek-dosyalar/proje/DURUM.md.
- Çıkarım: Beş satır yeter: amaç, kaynak, son durum, kalan iş, sınırlar.
- Kaynak: [Codex ile çalışma düzeni](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex)

## 157. Masaüstü için altı hazır iş
- Öğrenme hedefi: Masaüstü uygulamasında bugün denenebilecek altı işi istek ve denetimiyle birlikte görmek.
- Ana kavram: İstek ve denetim çifti.
- Görsel mekanizma: Her kart bir iştir: üstte istek, altta sizin yapacağınız denetim.
- Günlük örnek: İyi bir yemek defteri malzemenin yanına “piştiğini nasıl anlarsınız?” notunu da yazar.
- Benzetmenin sınırı: Yemeğin piştiğini tadınca anlarsınız. Birleştirilmiş tablonun doğruluğu ancak sayınca belli olur.
- Bilimsel sınır: İstekler örnektir; dosya adlarını ve sınırları kendi işinize göre değiştirin. Kişisel veri girmeden önce kurum kuralına bakın.
- Çıkarım: İsteği yazarken denetimini de yazın.
- Kaynak: ornek-dosyalar/hazir-istekler.md. · [Masaüstü uygulaması](https://code.claude.com/docs/en/desktop)

## 158. IDE için altı hazır iş
- Öğrenme hedefi: IDE içinde kod yazmayan birinin de yapabileceği altı işi istek ve denetimiyle görmek.
- Ana kavram: Dosya yanında çalışma.
- Görsel mekanizma: Her kartta @ ile gösterilen dosya vardır; değişiklik satır satır görünür.
- Günlük örnek: Terzi provada iğneyle tutturur; dikişi siz aynaya baktıktan sonra atar.
- Benzetmenin sınırı: Aynada eğri dikişi görürsünüz. Yönergede kayan bir sözcük ise ancak farkı okuyunca ortaya çıkar.
- Bilimsel sınır: İstekler örnektir. Duyuru sayfası yayına ancak kurumun kendi sürecinden geçerek çıkar.
- Çıkarım: Okuyan işle başlayın, değiştiren işe sonra geçin.
- Kaynak: ornek-dosyalar/hazir-istekler.md. · [VS Code eklentisi](https://code.claude.com/docs/en/vs-code-guide) · [Codex IDE eklentisi](https://learn.chatgpt.com/docs/codex/ide)

## 159. Komut satırı için altı hazır iş
- Öğrenme hedefi: Komut satırında tek satırla yapılabilen altı işi sınırı ve denetimiyle birlikte görmek.
- Ana kavram: Tek satırlık iş.
- Görsel mekanizma: Her kart kopyalanabilir bir komuttur; altındaki not sınırını söyler.
- Günlük örnek: Çamaşır makinesinin programını seçer, çıkarken suyu da kontrol edersiniz.
- Benzetmenin sınırı: Makine bitince öter. Komut ise yanlış sonuçla da sessizce bitebilir.
- Bilimsel sınır: Harcama sınırı, aracın kendi tahminine göre işler; kesin fatura değildir. /loop yalnız oturum açıkken çalışır.
- Çıkarım: Tek satırlık işin bile bir sınırı ve bir denetimi olsun.
- Kaynak: ornek-dosyalar/hazir-istekler.md. · [Etkileşimsiz kip](https://code.claude.com/docs/en/headless) · [Zamanlanmış istekler](https://code.claude.com/docs/en/scheduled-tasks) · [codex exec](https://learn.chatgpt.com/docs/non-interactive-mode)

## 160. Beş ekip, benzer işler
- Öğrenme hedefi: Kendi ekibinde yapay zekâya uygun bir işi seçebilmek.
- Ana kavram: Kullanımı ekibin adı değil, işin türü belirler.
- Görsel mekanizma: Beş blok beş çalışma alanıdır; hepsi aynı sayıda taştır. Tablo işi olan bölümler aynı biçime dönüşür.
- Günlük örnek: Terzi de marangoz da metre kullanır. İş farklı, alet aynıdır.
- Benzetmenin sınırı: Metre herkes için aynı ölçer. Yapay zekâ ise her ekibin kendi örneğiyle ayrıca sınanmalıdır.
- Bilimsel sınır: Beş ekip örnektir; her iş yerinin yapısı başkadır. Aynı tür iş, sizde başka bir ekipte olabilir.
- Çıkarım: “Yapay zekâ bizim ekibe uyar mı?” demeyin. “Şu iş uyar mı?” deyin.
- Kaynak: Kurgu örnekler.

## 161. İyi istek dört ayak üstünde durur
- Öğrenme hedefi: Amaç, bağlam, sınır ve çıktı içeren bir istek yazabilmek.
- Ana kavram: İstemin dört bileşeni.
- Görsel mekanizma: Levha isteğinizdir. Eksik her ayak levhayı eğer; üstündeki iş kayar.
- Günlük örnek: Taksiye binip “beni götür” demezsiniz: nereye, hangi yoldan, saat kaça kadar söylersiniz.
- Benzetmenin sınırı: Şoför anlamazsa sorar. Model çoğu zaman sormaz, tahmin edip devam eder.
- Bilimsel sınır: Dört bileşen bir hatırlatma çerçevesidir. İyi istek hatayı azaltır, sonucu kontrol etme gereğini kaldırmaz.
- Çıkarım: Amaç, bağlam, sınır, çıktı: biri eksikse işi tahmine bırakmışsınız demektir.
- Kaynak: İstem yazma kılavuzları. · [OpenAI kılavuzu](https://developers.openai.com/api/docs/guides/prompt-engineering)

## 162. Açık talepleri süzün, sıralayın, doğrulayın
- Öğrenme hedefi: Bir tabloda süzme, sıralama ve toplamı yapıp eksik kaydı ayırabilmek.
- Ana kavram: Denetlenebilir tablo işlemi.
- Görsel mekanizma: Her taş 1 TL. Tablo ile taş yığınları aynı kayıttan beslenir.
- Formül: `T=\sum_{i:\,d_i=\text{Açık}} a_i` · semboller: `T` açık taleplerin toplamı (TL); `a_i` i. kaydın tutarı (TL); `d_i` i. kaydın durumu; `i` kaydın sırası; yalnız durumu “Açık” olanlar
- Günlük örnek: Cüzdandaki fişleri ayıklamak gibi: ödenenleri kenara koyar, kalanları tarihe dizer, toplarsınız. Silik bir fişi sıfır lira saymazsınız.
- Benzetmenin sınırı: Cüzdanda yanlışı gözünüz yakalar. Binlerce satırda yakalayamaz; o yüzden formülü ve kayıt sayısını da denetlersiniz.
- Bilimsel sınır: Kayıtlar kurgudur, gerçek bir kurumun verisi değildir.
- Çıkarım: Yapay zekâ işlemi hızlandırır. Sonucu onaylayan kişi sizsiniz.
- Kaynak: ornek-dosyalar/talepler.csv ve kalite_hatasi.csv (kurgu).

## 163. Tutmayan iki satır nerede?
- Öğrenme hedefi: İki listeyi eşleştirip farkları türüne göre ayırabilmek.
- Ana kavram: Mutabakat.
- Görsel mekanizma: Makbuzlar banka kayıtlarıyla satır satır eşleşir; tutmayan satırlar işaretlenir.
- Formül: `\Delta=B-M,\qquad 9\mid\Delta\;?` · semboller: `B` bankadaki tutar: 1.520; `M` makbuzdaki tutar: 1.250; `\Delta` fark: 270; `9\mid\Delta` fark dokuza bölünüyorsa iki rakam yer değiştirmiş olabilir
- Günlük örnek: Çorapları eşleştirince sorun hepsinde değil, tek kalan iki çoraptadır.
- Benzetmenin sınırı: Tek çorabı atarsınız. Tek kalan kaydı ise atamaz, kapatamaz, yalnız ilgilisine sorarsınız.
- Bilimsel sınır: Kayıtlar kurgudur. Dokuza bölünme bir ipucudur, kanıt değildir.
- Çıkarım: Toplama değil, tutmayan satıra bakın.
- Kaynak: Kurgu kayıtlar.

## 164. Altmış ödemeden hangisine bakmalı?
- Öğrenme hedefi: Aykırı kayıtları sağlam bir ölçüyle bulup suçlamadan incelemeye alabilmek.
- Ana kavram: Aykırı değer arama.
- Görsel mekanizma: Altmış ödeme altmış sütun. Yatay kuşak olağan aralıktır; dışına çıkan sütunlar yanar.
- Formül: `z=0{,}6745\,\frac{x-m}{\mathrm{MAD}}` · semboller: `x` ödeme tutarı; `m` ortanca: 895; `\mathrm{MAD}` ortancadan olağan sapma: 157; `z` 3,5’i aşarsa incele
- Günlük örnek: Sınıfta herkesin boyu birbirine yakınken bir metre doksanlık çocuk hemen göze çarpar.
- Benzetmenin sınırı: Uzun çocuk yanlış bir şey yapmamıştır. Aykırı ödeme de çoğu zaman haklı bir nedene dayanır.
- Bilimsel sınır: Ödemeler kurgudur. Olağan aralıkta kalan bir kayıt da hatalı olabilir.
- Çıkarım: Aykırı kayıt hüküm değil, sorudur.
- Kaynak: src/arac-hesap.ts. · [Iglewicz ve Hoaglin yöntemi, NIST](https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm)

## 165. Temizlemek, silmek değildir
- Öğrenme hedefi: Tekrar eden ve eksik kaydı silmeden ayırıp süreci durdurabilmek.
- Ana kavram: Kontrol kapısı.
- Görsel mekanizma: 1 taş 1 TL. İkiz sütun tekrarı, içi boş cam eksik tutarı gösterir. Onay düzlemi, insan karar verene kadar kapalı kalır.
- Günlük örnek: Komşunun anahtarını bulsanız atmazsınız; sahibini sorarsınız.
- Benzetmenin sınırı: Anahtarın sahibi bir kişidir. Bir kaydın doğrusunu bulmak için birkaç birime sormak gerekebilir.
- Bilimsel sınır: Kayıtlar kurgudur (ornek-dosyalar/kalite_hatasi.csv). İşlem kaydı gösterim amaçlıdır.
- Çıkarım: İyi bir sistem hatayı örtmez; işi durdurup size gösterir.
- Kaynak: NIST AI 600-1. · [NIST AI 600-1](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)

## 166. Cevap hangi sayfada?
- Öğrenme hedefi: Genel kural ile istisnayı sayfa numarasıyla ayırıp olmayan bilgiyi “yok” diye bırakabilmek.
- Ana kavram: Dayanağıyla cevap.
- Görsel mekanizma: 12 sayfalık kurgu belge. Dayanak olan sayfalar öne çıkar.
- Günlük örnek: İlaç kutusunda günde iki yazar; prospektüsün içinde “böbrek hastaları hariç” yazar.
- Benzetmenin sınırı: Prospektüste uyarılar kalın yazılır. Uzun bir belgede istisna sıradan bir satır gibi durabilir.
- Bilimsel sınır: Belge kurgudur, gerçek bir başvuru takvimi değildir. Sayfa numarası tek başına yetmez; sayfayı açıp okuyun.
- Çıkarım: Şunları sorun: genel kural ne, istisnası ne, hangi sayfada, ne eksik?
- Kaynak: ornek-dosyalar/kurgu_basvuru_12s.pdf. · [Liu vd., 2024](https://aclanthology.org/2024.tacl-1.9/)

## 167. Tek sözcük süreyi değiştirir
- Öğrenme hedefi: İki metin sürümünü karşılaştırırken küçük sözcük değişikliklerini yakalayabilmek.
- Ana kavram: Metin karşılaştırma.
- Görsel mekanizma: İki sürüm yan yana durur. Büyük değişiklik hemen görünür, küçük değişiklik en sonda aydınlanır.
- Günlük örnek: “Perşembeye kadar” ile “perşembe dâhil” arasında bir gün vardır.
- Benzetmenin sınırı: Arkadaşınıza sorup düzeltirsiniz. Kaçırılmış itiraz süresi çoğu zaman geri gelmez.
- Bilimsel sınır: Metinler kurgudur; gerçek süre hesabında resmî metne ve hukuk birimine bakılır.
- Çıkarım: Özet istemeyin; madde madde fark isteyin.
- Kaynak: Kurgu metin.

## 168. Bir cümleyi üçe bölmek
- Öğrenme hedefi: Resmî bir metni anlamını bozmadan sadeleştirip sonucu ölçebilmek.
- Ana kavram: Okunabilirlik.
- Görsel mekanizma: Her küre bir sözcük, her yay bir cümledir.
- Günlük örnek: Büyükanneye telefonda yol tarif eder gibi: önce sola, sonra düz, sonra fırının yanı.
- Benzetmenin sınırı: Büyükanne anlamazsa sorar. Müşteri çoğu kez sormaz, yanlış belgeyle gelir.
- Bilimsel sınır: Metinler kurgudur. Sözcük sayısı kolay okunmanın yalnız bir ölçüsüdür; hukuki karşılığı olan sözler değiştirilmeden önce birime sorulur.
- Çıkarım: Sadeleştirin, sonra eksik söz var mı diye iki metni yan yana okuyun.
- Kaynak: src/yeni-hesap.ts. · [Flesch, 1948](https://doi.org/10.1037/h0057532)

## 169. Taslak modelden, imza sizden
- Öğrenme hedefi: Bilinen bilgiden taslak yazdırıp eksikleri işaretletebilmek.
- Ana kavram: Uydurmadan taslak.
- Görsel mekanizma: Sayfada bilinenler yazılıdır; bilinmeyenler boş kutu olarak öne çıkar.
- Günlük örnek: Davetiye taslağında tarihi bilmiyorsanız “…/…/…” bırakırsınız; aklınıza gelen günü yazmazsınız.
- Benzetmenin sınırı: Davetiyede boşluk hemen görülür. Model boşluğu inandırıcı bir metinle doldurabilir; “uydurma, işaretle” demek gerekir.
- Bilimsel sınır: Kurgu bir yazıdır; resmî işlem ya da mevzuat görüşü değildir. Biçim, dayanak ve yetki kurumca denetlenir.
- Çıkarım: Şöyle isteyin: “Bilmediğini uydurma, köşeli ayraçla işaretle.”
- Kaynak: ornek-dosyalar/resmi_yazi_taslak.md.

## 170. Mesaj doğru masaya
- Öğrenme hedefi: Yönlendirme önerisinde “emin değilim” kutusunun neden gerekli olduğunu açıklayabilmek.
- Ana kavram: Metin sınıflandırma.
- Görsel mekanizma: 40 mesaj beş kanala akar. Beşinci kanal boş değildir: emin olunmayanlar insana gider.
- Günlük örnek: Postacı adresi okuyamadığı zarfı rastgele bir kapıya bırakmaz.
- Benzetmenin sınırı: Postacı okuyamadığını bilir. Modele “emin değilim” seçeneğini siz vermezseniz hepsini bir yere dağıtır.
- Bilimsel sınır: Mesajlar ve sayılar kurgudur. Yanlış yönlendirme süre kaybettirir; ilk haftalarda önerilerin hepsi elle denetlenmelidir.
- Çıkarım: Her sınıflandırmaya bir “emin değilim” kutusu ekleyin.
- Kaynak: src/yeni-hesap.ts. · [Sebastiani, 2002](https://doi.org/10.1145/505282.505283)

## 171. Gerçek veriden bilgi notu
- Öğrenme hedefi: Rapordaki iki tutardan pay hesaplayıp yalnızca verinin söylediğini yazabilmek.
- Ana kavram: Pay hesabı ve yorum sınırı.
- Görsel mekanizma: Diskin alanı bütçenin tamamı, ayrılan dilim %8,71’lik paydır.
- Formül: `p_i=\frac{x_i}{x_1+x_2}\times 100` · semboller: `p_i` kalemin payı (%); `x_1` 2.561.821.463,64 TL, mahallî idare bütçesi; `x_2` 244.484.126,01 TL, bağış ve yardımlar; `i` kalemin sırası, 1 veya 2
- Günlük örnek: Aile bütçesinde maaşın payını hesaplamak kolaydır; bu, ayın iyi geçip geçmediğini söylemez.
- Benzetmenin sınırı: Evde nedeni bilirsiniz. Rapordaki iki sayıya bakan model bilmez; sorarsanız inandırıcı bir neden uydurabilir.
- Bilimsel sınır: Tutarlar rapordan, paylar bu iki tutardan hesaplanmıştır. Finansman bileşimini gösterir; performans veya neden göstermez.
- Çıkarım: Ölçüleni yazın, hesabı gösterin, yorumu ayırın.
- Kaynak: Rapor §2.3, PDF s. 59. · [Altındağ Belediyesi 2025 Faaliyet Raporu](https://www.altindag.bel.tr/upload/raporlardosyalar/4c2d8IISpAHxo0f.pdf#page=59)

## 172. Gelecek ay kaç talep gelir?
- Öğrenme hedefi: Basit bir tahmini hata payıyla birlikte sunabilmek.
- Ana kavram: Zaman serisi ve belirsizlik.
- Görsel mekanizma: Sırtın yeri talep sayısı, genişliği belirsizliktir; tahmin bölümünde sırt yayılır.
- Formül: `\hat y_{t}=y_{t-12}+a\ \pm\ 2\sigma` · semboller: `\hat y_t` bu ayın tahmini; `y_{t-12}` geçen yılın aynı ayı; `a` yıllık artış: 52; `\sigma` olağan sapma: 20
- Günlük örnek: Bayram öncesi fırıncı geçen bayramı hatırlar, biraz fazla ekmek yapar.
- Benzetmenin sınırı: Fırıncı yeni açılan rakibi duyar. Yöntem yalnız geçmişi bilir; beklenmedik olayı siz eklersiniz.
- Bilimsel sınır: Seri kurgudur. Karmaşık modele geçmeden önce bu yalın yöntemi geçip geçmediğine bakılır.
- Çıkarım: Aralığı olmayan tahmin, tahmin değil temennidir.
- Kaynak: src/yeni-hesap.ts. · [Hyndman ve Athanasopoulos](https://otexts.com/fpp3/)

## 173. Aynı duraklar, üçte bir yol
- Öğrenme hedefi: Rota sorununda dil modeli yerine en iyileme yönteminin neden kullanıldığını söyleyebilmek.
- Ana kavram: En iyileme.
- Görsel mekanizma: 22 durak, tek araç. Yol önce liste sırasıyla, sonra en yakına giderek, sonra kesişmeler çözülerek kurulur.
- Formül: `L=\sum_{i=1}^{22} d(s_i,s_{i+1})` · semboller: `L` toplam yol; `s_i` i. sıradaki durak; `d` iki durak arası uzaklık; `22` durak sayısı; son durak başa bağlanır
- Günlük örnek: Market listesini reyon sırasına dizerseniz aynı koridora iki kez girmezsiniz.
- Benzetmenin sınırı: Markette koridorlar bellidir. Şehirde tek yön, trafik ve teslim saati de hesaba katılır.
- Bilimsel sınır: Duraklar kurgu, uzaklıklar kuş uçuşudur. Bulunan yol iyi bir çözümdür, en kısası olduğu kanıtlanmadı.
- Çıkarım: Her soru dil modeli sorusu değildir; bazıları hesap sorusudur.
- Kaynak: src/yeni-hesap.ts. · [Croes, 1958](https://doi.org/10.1287/opre.6.6.791)

## 174. Kuyruk neden birden patlar?
- Öğrenme hedefi: Doluluk arttıkça beklemenin neden doğrusal değil, hızla arttığını gösterebilmek.
- Ana kavram: Kuyruk kuramı.
- Görsel mekanizma: Dört gişe, dört doluluk oranı. Önündeki bloklar, içerideki ortalama kişi sayısıdır.
- Formül: `L=\frac{\rho}{1-\rho}` · semboller: `\rho` doluluk: geliş hızı bölü hizmet hızı; `L` içerideki ortalama kişi; `1-\rho` boş kalan pay; `0{,}95` doluluk %95 ise L = 19
- Günlük örnek: Otoyolda araç sayısı biraz artar, trafik birden durur.
- Benzetmenin sınırı: Sürücü kalabalığı görüp başka yola sapar. Gişedeki müşterinin gidecek başka yeri olmayabilir.
- Bilimsel sınır: Tek gişeli, rastgele gelişli en yalın kuyruk modeli. Randevu ve çok gişe sonucu değiştirir.
- Çıkarım: Kapasiteyi son yüzdeye kadar doldurmak verim değil, kuyruktur.
- Kaynak: src/yeni-hesap.ts. · [Little, 1961](https://doi.org/10.1287/opre.9.3.383)

## 175. Eşiği bedel belirler
- Öğrenme hedefi: İki hatanın bedelinden en uygun eşiği hesaplayabilmek.
- Ana kavram: Karar eşiği.
- Görsel mekanizma: Yatay eksen eşik, derinlik kaçırma bedeli, yükseklik beklenen bedeldir; iz en iyi eşiktir.
- Formül: `C(e)=\pi\,C_k\,\Phi(e-d')+(1-\pi)\,C_y\,\big(1-\Phi(e)\big)` · semboller: `e` eşik; `C_k` kaçırılan sorunun bedeli; `C_y` yanlış alarmın bedeli; `\pi` sorunlu işlem oranı: 0,10; `d'` ayrım gücü: 1,5
- Günlük örnek: Evden çıkarken gökyüzü biraz bulutluysa şemsiye almazsınız; düğüne gidiyorsanız alırsınız.
- Benzetmenin sınırı: Şemsiyede bedeli siz ödersiniz. İş yerinde bedeli çoğu kez müşteri öder.
- Bilimsel sınır: Bedeller kurgudur. Gerçek işte para dışındaki zararlar da tartılmalıdır.
- Çıkarım: Doğru eşik teknik değil, değer yargısı içeren bir karardır.
- Kaynak: src/ileri-hesap.ts. · [Fawcett, 2006](https://doi.org/10.1016/j.patrec.2005.10.010)

## 176. Kazancı kontrolle birlikte hesaplayın
- Öğrenme hedefi: Zaman kazancını kontrol ve hata bedeliyle birlikte hesaplayabilmek.
- Ana kavram: Net kazanç.
- Görsel mekanizma: Her kadran altmış dakikadır; renkli yaylar işin bölümleridir.
- Formül: `S=t+k+d+q\,B` · semboller: `t` taslak: 10 dk; `k` kontrol: 15 dk; `d` düzeltme: 5 dk; `q` gözden kaçan hata payı; `B` bir hatanın bedeli: 90 dk
- Günlük örnek: Hazır yemek hızlıdır; son kullanma tarihine bakmayı atlarsanız hastanede daha çok beklersiniz.
- Benzetmenin sınırı: Bozuk yemek kokar. Yanlış sayı kokmaz; hatayı ancak kontrol eden bulur.
- Bilimsel sınır: Süreler kurgudur; kendi işinizde kronometreyle ölçün. Bir deneyde yazı işlerinde süre ortalama %40 kısaldı (Noy ve Zhang, 2023); o işler kurum bilgisi gerektirmiyordu.
- Çıkarım: Kazanç, kontrolden sonra elde kalandır.
- Kaynak: src/yeni-hesap.ts. · [Noy ve Zhang, 2023](https://doi.org/10.1126/science.adh2586)

## 177. Hangi işi tek tek kontrol etmeli?
- Öğrenme hedefi: Hata olasılığı ve bedelinden hangi işin tek tek kontrol edileceğine karar verebilmek.
- Ana kavram: Kontrol eşiği.
- Görsel mekanizma: Yatay eksen hata olasılığı, derinlik hatanın bedeli; tepe kesilince düzlük, kontrol etmenin sabit bedelidir.
- Formül: `\text{kontrol et}\iff q\,B>K\iff q>\frac{K}{B}` · semboller: `q` çıktının hatalı olma olasılığı; `B` hatanın bedeli: 90 dk; `K` kontrolün bedeli: 5 dk; `K/B` eşik
- Günlük örnek: Ucuz bir kalemi denemeden alırsınız; ikinci el arabayı ustaya gösterirsiniz.
- Benzetmenin sınırı: Arabada zarar sizindir. İş yerinde zararın bir bölümü müşterinindir; sınır daha aşağı çekilmeli.
- Bilimsel sınır: Kontrolün her hatayı yakaladığı varsayıldı. İmza gerektiren işte kontrol her durumda zorunludur.
- Çıkarım: Kontrol alışkanlık değil, hesaplanan bir karardır.
- Kaynak: src/ileri-hesap.ts. · [Howard, 1966](https://doi.org/10.1109/TSSC.1966.300074)

## 178. İstekten onaya altı durak
- Öğrenme hedefi: Bir ajan işinde nerede durulması gerektiğini gösterebilmek.
- Ana kavram: Onay noktası olan iş akışı.
- Görsel mekanizma: İş altı duraktan geçer, her durakta bir kat kazanır ve iz bırakır. Son durakta sizi bekler; açıklık kendiliğinden açılmaz.
- Günlük örnek: Tansiyonunuzu cihaz ölçer, hemşire yazar; ilacı yalnızca doktor değiştirir.
- Benzetmenin sınırı: Hastanede sorumlular bellidir. Yazılımda onay noktasını siz tanımlamazsanız sistem durmaz.
- Bilimsel sınır: Akış temsilîdir. KVKK, etken yapay zekâ için ayrıca bir belge yayımlamıştır.
- Çıkarım: Ajan hazırlar, araç hesaplar, insan onaylar.
- Kaynak: KVKK, 12 Mart 2026. · [Etken Yapay Zekâ](https://www.kvkk.gov.tr/Icerik/8683/etken-yapay-zeka-agentic-ai)

## 179. On dakikada bir iş çözün
- Öğrenme hedefi: İstem yazma, araçla hesaplama ve doğrulamayı tek işte uygulayabilmek.
- Ana kavram: İste, hesapla, doğrula.
- Görsel mekanizma: Kadranın on dilimi on dakikadır; her adım kendi diliminde yükselir.
- Günlük örnek: İlk kez pilav yaparken ölçüyü yazar, saate bakar, sonunda tadarsınız.
- Benzetmenin sınırı: Pilavda damak tadı değişir. Burada doğru cevap tektir: 750.
- Bilimsel sınır: Kayıtlar kurgudur. Gerçek ya da kişisel veri kullanmayın. Süre öneridir.
- Çıkarım: Bugün buradan bir alışkanlıkla çıkın: isteyin, hesaplayın, doğrulayın.
- Kaynak: ornek-dosyalar klasörü. · [ETOPLA](https://support.microsoft.com/tr-tr/excel/functions/sumif-function)

## 180. Tek cümleden çalışan araç
- Öğrenme hedefi: Küçük bir hesap aracını tek cümleyle tarif edip sonucunu elle sınayabilmek.
- Ana kavram: Tarif ederek araç yapmak.
- Görsel mekanizma: Cümlenin harfleri yere iner: kırk sekizi karo, altısı kutu olur. Sürgü çekilince oda büyür, hesap yenilenir.
- Formül: `n=\lceil 1{,}1\;a\,b\rceil,\qquad k=\Big\lceil\frac{n}{10}\Big\rceil` · semboller: `a,\ b` odanın eninde ve boyunda yan yana duran karo; `1{,}1` kırılan ve kesilen karolar için %10 pay; `n` alınacak karo; `k` kutu sayısı; kutuda 10 karo var; `\lceil\ \rceil` yukarı yuvarlar: yarım kutu satılmaz
- Günlük örnek: Terziye kumaşı değil, derdimizi anlatırız: “Kolu şurada bitsin, cebi olsun.”
- Benzetmenin sınırı: Terzi anlamadığını sorar. Araç, yanlış anladığı hesabı da düzgün bir düğmeyle sunar.
- Bilimsel sınır: Karo 50 santimetre, kutu 10 karo kabul edildi. Artifact ücretsiz pakette de var (01.01.2027) ve paylaşılana kadar yalnız size açıktır; yine de kişisel veri koymayın. Kurum sunucusu isteyen iç araç bu yolla yayımlanmaz.
- Çıkarım: Aracı tarif ediyoruz, hesabını bildiğimiz örnekle sınıyoruz.
- Kaynak: [Artifact nedir?](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them) · [Claude Code’da artifact](https://code.claude.com/docs/en/artifacts)

## 181. Önce sınavı yazıyoruz
- Öğrenme hedefi: Bir işi vermeden önce geçti ya da kaldı diye okunan ölçütler yazabilmek.
- Ana kavram: Ölçütle biten iş.
- Görsel mekanizma: Her kapı bir ölçüttür ve gittikçe daralır. Gövde takıldığı kapıdan döner, yontulur, yeniden dener.
- Formül: `\text{bitti}\iff\sum_{i=1}^{n}g_i=n` · semboller: `g_i` i. ölçüt: geçtiyse 1, kaldıysa 0; `n` yazdığımız ölçüt sayısı: 5; `\sum` geçilen ölçütleri sayar; `\iff` ancak ve ancak: biri eksikse iş sürer
- Günlük örnek: Anahtarcı, anahtarı kilitte dönene kadar eğeler.
- Benzetmenin sınırı: Kilit yalan söylemez. Bizim ölçütümüz ise eksik olabilir: ajan, sınavı geçen ama işe yaramayan bir çizelge de getirir.
- Bilimsel sınır: Çizelge kurgudur. Claude Code’da bu yolun komutu /goal’dür; koşula “en çok 20 tur” gibi bir sınır da yazılır. Her tur ücretlidir. Ölçütleri ajanın değiştirmesine izin vermeyin.
- Çıkarım: Ölçütü biz yazarız, denemeyi ajan yapar.
- Kaynak: [Hedefe kadar çalıştırma: /goal](https://code.claude.com/docs/en/goal) · [İyi çalışma alışkanlıkları](https://code.claude.com/docs/en/best-practices)

## 182. Yaptığına bakıp düzelten ajan
- Öğrenme hedefi: Görünen bir işi ekran görüntüsüyle denetleyen döngüyü kurabilmek.
- Ana kavram: Görerek doğrulama.
- Görsel mekanizma: Metal çerçeve panonun önünden geçer; yerinden oynamış karolar işaretlenir, döner ve yerine oturur.
- Formül: `k_{t+1}=k_t-d_t,\qquad k_T=0` · semboller: `k_t` t. bakışta görülen kusur; `d_t` o turda düzeltilen kusur; `t` kaçıncı bakış olduğu; `k_T=0` son bakışta kusur kalmaması
- Günlük örnek: Tablo asan iki adım geri çekilip bakar, sonra bir ucunu kaldırır.
- Benzetmenin sınırı: Biz eğriliği bir bakışta sezeriz. Model görüntüyü okurken küçük kaymaları kaçırabilir; son bakış yine bizimdir.
- Bilimsel sınır: Pano kurgudur. Tarayıcıyı ajana açmak, o tarayıcıda açık duran hesaplarımızı da açmaktır: bu iş için ayrı bir profil kullanın.
- Çıkarım: Görülmeden biten iş, yarım iştir.
- Kaynak: [Claude Code ve tarayıcı](https://code.claude.com/docs/en/chrome) · [Uzun işte görerek sınama](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)

## 183. Planı önce biz delelim
- Öğrenme hedefi: Bir planın zayıf yerlerini modele buldurup gerçek itirazı boş itirazdan ayırabilmek.
- Ana kavram: Karşı görüşle sınama.
- Görsel mekanizma: Su, duvardaki en alçak açığa kadar yükselir ve oradan akar. Açık kapanınca bir sonrakini bulur.
- Formül: `\text{isabet}=\frac{g}{g+b}=\frac{2}{6}\approx\%33` · semboller: `g` gerçek çıkan itiraz: 2; `b` boş çıkan itiraz: 4; `g+b` modelin yazdığı bütün itirazlar; `\text{isabet}` dikkate değer itirazın payı
- Günlük örnek: Çadırı kuran, içine girip üstüne bir kova su döktürür.
- Benzetmenin sınırı: Su yalnız deliği bulur. Model ise kusur sorunca mutlaka bir kusur yazar, delik olmasa da.
- Bilimsel sınır: Plan ve itirazlar kurgudur. Her itirazı düzeltmeye kalkmak planı gereksiz yere şişirir; hangisinin gerçek olduğuna işi bilen karar verir.
- Çıkarım: Övgü istemeyin, açık isteyin.
- Kaynak: [İşi başka bir göze okutma](https://code.claude.com/docs/en/best-practices) · [Kusur aramanın çalışma kalıpları](https://www.anthropic.com/engineering/building-effective-agents)

## 184. Aynı işi beş kez yaptıralım
- Öğrenme hedefi: Aynı işi bağımsız ajanlara yaptırıp önceden yazılmış ölçütle seçebilmek.
- Ana kavram: Koşut deneme ve hakem.
- Görsel mekanizma: Beş kaidede aynı 96 taştan beş ayrı biçim durur. Halka hepsini aynı ölçütle tartar; dördü iner, biri öne çıkar.
- Formül: `S_j=\sum_{i=1}^{3}w_i\,p_{ij}` · semboller: `S_j` j. adayın puanı; `w_i` ölçütün ağırlığı: 0,5; 0,3; 0,2; `p_{ij}` j. adayın i. ölçütten aldığı puan, 10 üzerinden; `\sum` üç ölçütü toplar
- Günlük örnek: Logo isteyen firma tek taslağa bakmaz, beşini masaya dizer.
- Benzetmenin sınırı: Beş tasarımcının beş ayrı gözü vardır. Beş ajan aynı modelse hepsi aynı yerde yanılabilir.
- Bilimsel sınır: Puanlar kurgudur. Oylamada çoğunluk kazanırdı, burada en iyisi kazanır; bunun için ölçüt baştan yazılmış olmalıdır. Model hakem uzun ve süslü metni kayırabilir, birinciyi siz de okuyun.
- Çıkarım: Ölçüt önce, aday sonra.
- Kaynak: [Koşut deneme ve oylama](https://www.anthropic.com/engineering/building-effective-agents) · [Çok ajanlı iş akışları](https://code.claude.com/docs/en/workflows)

## 185. Planlayan, yapan, sınayan
- Öğrenme hedefi: Üç rolü ayırmanın ne kazandırdığını ve kaça mal olduğunu söyleyebilmek.
- Ana kavram: Rol ayrımı ve ortak görev listesi.
- Görsel mekanizma: Dönen masa ortak görev listesidir. Görev yapanın önünde bakır olur, sınayanın önünde damga alır ya da geri döner.
- Formül: `Y=n+g,\qquad \frac{B_e}{B_a}\approx\frac{15}{4}` · semboller: `n` listedeki görev: 12; `g` geri çevrilen görev: 2; `Y` toplam yapım; `B_e,\ B_a` ekibin ve tek ajanın belirteç harcaması; sohbet 1 sayılır
- Günlük örnek: Lokantada siparişi alan, pişiren ve tabağa son kez bakan ayrı kişilerdir.
- Benzetmenin sınırı: Mutfakta herkes aynı kokuyu alır. Ajanların her biri yalnız kendisine yazılanı bilir; eksik yazılan görev eksik yapılır.
- Bilimsel sınır: Katlar Anthropic’in kendi araştırma sisteminde ölçtüğü değerlerdir. Claude Code’da ajan ekipleri deneyseldir ve kapalı gelir (01.01.2027). Parçalar birbirini bekliyorsa tek ajan daha iyi çalışır.
- Çıkarım: Yapan ile sınayan ayrı olsun.
- Kaynak: [Ajan ekipleri](https://code.claude.com/docs/en/agent-teams) · [Çok ajanlı araştırma sistemi](https://www.anthropic.com/engineering/multi-agent-research-system)

## 186. Gece çalışan iş, sabah teslim
- Öğrenme hedefi: Saatler süren bir işi kayıt, sınav ve sınırla bırakıp sabah denetleyebilmek.
- Ana kavram: Uzun süren iş ve ara kayıt.
- Görsel mekanizma: Her saat kemere bir taş konur, önüne bir kayıt düşer. Bozulan taş son kayda dönülerek yeniden konur; sabah kalıp iner.
- Formül: `P=1-\binom{N-1}{m}\Big/\binom{N}{m}` · semboller: `N` gece konan parça: 9; `m` sabah baktığımız parça: 3; `P` tek kusuru görme olasılığı; `\binom{N}{m}` N parçadan m tanesini seçme yolu
- Günlük örnek: Vardiya defteri tutulan fabrikada sabah gelen, gecenin ne yaptığını sormaz, okur.
- Benzetmenin sınırı: Usta deftere yazmadığını da hatırlar. Yeni açılan oturum yalnız yazılanı bilir.
- Bilimsel sınır: Gece kurgudur. Mart 2025’teki bir ölçümde en iyi model, insanın 50 dakikada bitirdiği işleri yarı yarıya başarıyordu; bu süre yedi ayda bir ikiye katlanıyordu, ama süreceği kesin değil. Geri alınamayan adımı geceye bırakmayın.
- Çıkarım: Kayıt yoksa gece mesaisi de yok.
- Kaynak: [Uzun süren ajan işleri](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) · [Ajanların iş süresi ölçümü](https://huggingface.co/papers/2503.14499)

## 187. İş bilgisayarda, onay cepte
- Öğrenme hedefi: Bilgisayarda süren işi telefondan izleyip hangi onayın yolda verilmeyeceğini söyleyebilmek.
- Ana kavram: Uzaktan denetim.
- Görsel mekanizma: Tren uzun iştir, bariyer izin sorusudur. Telefondan giden ışık bariyeri kaldırır.
- Formül: `T=T_0+n\,b` · semboller: `T_0` işin kendi süresi: 160 dakika; `n` bizden istenen onay: 3; `b` onay başına bekleme: masada 60, telefonda 2 dakika; `T` işin bittiği an
- Günlük örnek: Kapıcı kargoyu almadan önce bizi arar: “Alayım mı?”
- Benzetmenin sınırı: Kapıcı paketi görüp bize anlatır. Küçük ekranda ise adımın tamamı görünmeyebilir; anlamadığınızı onaylamayın.
- Bilimsel sınır: Süreler kurgudur. Bilgisayar açık, program çalışır kalmalıdır. Uzaktan denetim ücretli pakette vardır; kurumda yöneticinin açması gerekir (01.01.2027).
- Çıkarım: Cepten onaylanan adım da imzadır.
- Kaynak: [Claude Code: uzaktan denetim](https://code.claude.com/docs/en/remote-control)

## 188. Bavulu biz hazırlıyoruz
- Öğrenme hedefi: Modele ne vermeyeceğini seçmenin sonucu neden düzelttiğini açıklayabilmek.
- Ana kavram: Bağlam mühendisliği.
- Görsel mekanizma: Kırk blok bavula sığmaz ve bakır olan dipte kalır. Otuz ikisi rafa çıkınca sekizi yan yana durur.
- Formül: `R=n^{2},\qquad \frac{R_0}{R_1}=\Big(\frac{n_0}{n_1}\Big)^{2}` · semboller: `n_0` verilen bütün parçalar: 40; `n_1` seçtiğimiz parçalar: 8; `R` tartılan ikili ilişki sayısı; `R_0/R_1` ayıklamanın hafiflettiği kat
- Günlük örnek: Tatile kırk parça götüren, aradığı gömleği bulamaz.
- Benzetmenin sınırı: Bavulda eksik olanı fark ederiz. Model ise kendisine verilmeyen belgenin varlığını bilmez ve eksik olduğunu söylemez.
- Bilimsel sınır: Belge sayıları kurgudur. Gerçekte ilişki belge değil belirteç başına sayılır. Çok ayıklamak da zarar verir: gereken satırı atarsak cevap güvenli ama yanlış olur.
- Çıkarım: Neyi vermediğimiz de bir karardır.
- Kaynak: [Bağlam mühendisliği](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) · [Bağlam penceresi](https://code.claude.com/docs/en/context-window)

## 189. En iyi istem çoğalıyor
- Öğrenme hedefi: İstemi tahminle değil, örneklerde ölçerek iyileştirmeyi ve nerede durulacağını bilmek.
- Ana kavram: Ölçüp seçerek istem geliştirme.
- Görsel mekanizma: Her dal bir istemdir, ucunun yüksekliği puanıdır. En yüksek uç beş yeni dal verir, ötekiler kurur.
- Formül: `p_{k+1}=\max\big(p_k,\ \max_{j\le 5}s_j\big)` · semboller: `p_k` k. kuşağın en iyi puanı; `s_j` j. yeni istemin elli örnekteki puanı; `j\le5` her kuşakta beş yavru; `\max` en büyüğünü alır: puan geri gitmez
- Günlük örnek: Bahçıvan en çok meyve veren daldan aşı alır.
- Benzetmenin sınırı: Ağaç bir yılda meyve verir. İstem ise ölçtüğümüz elli örneği ezberleyebilir; hiç görmediği örneklerde yeniden ölçmek gerekir.
- Bilimsel sınır: Daldaki puanlar bir benzetimdir. Google’ın sonucu 2023’ten, PaLM 2 modelinden ve tek bir matematik sınavındandır; başka modelde aynı söz işe yaramayabilir.
- Çıkarım: İstemi beğeniyle değil, ölçüyle seçiyoruz.
- Kaynak: [Model kendi istemini iyileştiriyor](https://huggingface.co/papers/2309.03409) · [Başarı ölçütü ve sınama](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)

## 190. Eksik aleti kendisi yapıyor
- Öğrenme hedefi: Yinelenen bir işte ajana önce alet yaptırmanın ne zaman değdiğini hesaplayabilmek.
- Ana kavram: Alet yapan ajan.
- Görsel mekanizma: Tel örgü kurulur, üç örnekle sınanır, gözleri daralır. Sonra 240 taş tek seferde elenir.
- Formül: `n^{*}=\frac{y}{e-a}` · semboller: `y` aleti yazıp sınama süresi: 30 dakika; `e` bir dosyanın elle süresi: 1 dakika; `a` bir dosyanın aletle süresi: 0,05 dakika; `n^{*}` aletin kendini çıkardığı dosya sayısı
- Günlük örnek: Bir kilo ceviz elle kırılır. Bir çuval ceviz için önce kıracak alınır.
- Benzetmenin sınırı: Ceviz kıracağı denenmiş gelir. Ajanın aleti yenidir; hatası varsa aynı hatayı 240 kez, hızla yapar.
- Bilimsel sınır: Süreler kurgudur. Aleti önce dosyaların kopyasında, silme yetkisi olmadan çalıştırın. 32 dosyanın altında alet yapmaya değmez.
- Çıkarım: Önce üç örnek, sonra bütün çuval.
- Kaynak: [Modeller alet yapıcısı olarak](https://huggingface.co/papers/2305.17126) · [Ajanın kodla çalışması](https://www.anthropic.com/engineering/code-execution-with-mcp)

## 191. On bin mesajın haritası
- Öğrenme hedefi: Çok sayıda metni anlamına göre kümeleyip beklenmeyen konuyu bulabilmek.
- Ana kavram: Anlam yakınlığıyla kümeleme.
- Görsel mekanizma: Her taş dört mesajdır. Anlamı yakın olanlar aynı adaya iner; adanın alanı mesaj sayısıdır.
- Formül: `d(i,j)=1-\frac{v_i\cdot v_j}{\lVert v_i\rVert\,\lVert v_j\rVert}` · semboller: `v_i` i. mesajın anlamını taşıyan sayı dizisi; `v_i\cdot v_j` iki dizinin iç çarpımı; `\lVert v_i\rVert` dizinin uzunluğu; `d(i,j)` iki mesajın anlam uzaklığı: 0 ise yan yana
- Günlük örnek: Taşınırken eşyayı tek tek saymayız; mutfak, kitap, giysi diye yığarız ve ortada kalan kutuya bakarız.
- Benzetmenin sınırı: Biz yığına ad koyarken içini biliriz. Adanın adını ise model koyar ve yanlış koyabilir; ada adı değil, içindeki mesaj kanıttır.
- Bilimsel sınır: Mesajlar ve sayılar kurgudur. Gerçek mesajdan önce adlar ve numaralar ayıklanır. Anthropic’in bu yolla çalışan aracı, konusu bilinen yapay bir kümede konuları %94 doğrulukla yeniden buldu.
- Çıkarım: Büyük adaya değil, beklenmeyene bakın.
- Kaynak: [Clio: bir milyon konuşmanın haritası](https://huggingface.co/papers/2412.13678) · [BERTopic: belgeden konuya](https://huggingface.co/papers/2203.05794)

## 192. Kararı önce ikizinde deniyoruz
- Öğrenme hedefi: Bir düzen değişikliğini önce benzetimde, bugünü tutturduktan sonra deneyebilmek.
- Ana kavram: Benzetimle karar.
- Görsel mekanizma: İki masada aynı kişiler aynı anda gelir. Solda her gişenin kendi sırası, sağda hepsinin tek sırası vardır.
- Formül: `W_{\text{ayrı}}=\frac{\rho}{\mu-\lambda/c},\qquad W_{\text{tek}}=\frac{C}{c\,\mu-\lambda}` · semboller: `\lambda` dakikada gelen kişi: 1,5 dakikada bir; `\mu` bir gişenin dakikada bitirdiği iş: 4 dakikada bir; `c` gişe sayısı: 3; `\rho` gişenin doluluğu: %89; `C` gelen kişinin bekleme olasılığı; `W` ortalama bekleme
- Günlük örnek: Mobilyayı almadan önce yerine gazete kâğıdı serip ölçüsünü görürüz.
- Benzetmenin sınırı: Kâğıt yalnız yeri gösterir, rahatlığı göstermez. İkiz de bekleme süresini söyler, memnuniyeti söylemez.
- Bilimsel sınır: Geliş ve iş süreleri kurgudur; ortalama, yüz bin kişilik benzetimden okunur ve kuyruk kuramıyla sınanır. Her gişenin her konuya bakabildiği kabul edildi. Bu doğru değilse kazanç küçülür.
- Çıkarım: İkiz bugünü tutturmadıysa yarını da söyleyemez.
- Kaynak: [SimPy: kuyruk benzetimi](https://pypi.org/project/simpy/)

## 193. Yayımlamadan önce yirmi dört okur
- Öğrenme hedefi: Bir metni yapay okurlarla prova edip bunun gerçek okurun yerini neden tutmadığını söyleyebilmek.
- Ana kavram: Yapay okurla prova.
- Görsel mekanizma: Amfide dört tipten yirmi dört okur oturur. Takılan ayağa kalkar; satır değişince çoğu oturur.
- Formül: `\hat p=\frac{k}{n},\qquad \frac{17}{24}\to\frac{3}{24}` · semboller: `k` o satırda takılan okur; `n` okur sayısı: 24; `\hat p` takılma payı; `\to` satır değiştikten sonra
- Günlük örnek: Nikâh konuşmasını önce aynaya, sonra bir arkadaşa okuruz.
- Benzetmenin sınırı: Ayna da yapay okur da gerçekten anlamaz; yalnız bize kendi metnimizi yeniden duyurur.
- Bilimsel sınır: Takılma sayıları kurgudur. 2024’teki bir araştırmada, ikişer saatlik görüşmelerden kurulan 1.052 yapay kişi, sahiplerinin iki hafta sonraki kendi tutarlılığının %85’ine ulaştı. Görüşme yoksa model bazı grupların görüşünü belirgin biçimde yanlış yansıtır.
- Çıkarım: Yapay okurla prova, gerçek okurla karar.
- Kaynak: [Bin kişinin yapay benzetimi](https://huggingface.co/papers/2411.10109) · [Model kimin görüşünü yansıtıyor?](https://huggingface.co/papers/2303.17548)

## 194. Yürürken anlattık, plan hazır
- Öğrenme hedefi: Sesli notu görev, tarih ve taslağa çevirtip belirsiz kalanı sordurabilmek.
- Ana kavram: Sesten yapılı plana.
- Görsel mekanizma: Ses dalgası boynuzun geniş ağzından girer, dar ucundan ayrı ayrı bloklar olarak çıkar.
- Formül: `S=t\,h,\qquad i=g+r+y+b` · semboller: `t,\ h` süre ve konuşma hızı: 6 dakika, dakikada 130 sözcük; `S` notun yaklaşık sözcük sayısı; `g,\ r,\ y` görev, tarih ve yazı taslağı; `b` sorulması gereken belirsiz parça
- Günlük örnek: İyi bir yardımcı, kapıda söylediklerimizi masasında listeye çevirir.
- Benzetmenin sınırı: Yardımcı o toplantıdaydı, kimin ne demek istediğini bilir. Model yalnız sesi duyar; şakayı görev sanabilir.
- Bilimsel sınır: Not kurgudur. Toplantıyı kaydetmek herkesin bilgisine ve iznine bağlıdır. Ses tanıma özel adda ve gürültüde yanılır. Claude Code’daki dikte Türkçe bilir ama sesi sağlayıcının sunucusuna gönderir.
- Çıkarım: Anlatmak bizden, listeyi okumak da bizden.
- Kaynak: [Claude Code: sesle yazdırma](https://code.claude.com/docs/en/voice-dictation) · [Whisper: konuşmadan yazıya](https://huggingface.co/papers/2212.04356)

## 195. Cümleden elle tutulan parçaya
- Öğrenme hedefi: Ölçüsü yazılan küçük bir parçayı modele çizdirip basmadan önce sınayabilmek.
- Ana kavram: Ölçülü tasarımı tarif etmek.
- Görsel mekanizma: Uç, parçayı kat kat örer. Ayağa kalkan askının ağzına masa girer; masa kalınlaşınca yalnız ağız açılır.
- Formül: `n=\frac{h}{k},\qquad a=m+p` · semboller: `h` parçanın yüksekliği: 18 mm; `k` bir katın kalınlığı: 0,2 mm; `n` kat sayısı; `a=m+p` ağız: masanın kalınlığı artı 0,4 mm pay
- Günlük örnek: Marangoza “şu rafın altına sığsın” deriz, o da metresini çıkarır.
- Benzetmenin sınırı: Marangoz tahtanın nerede kırılacağını elinden bilir. Model çizdiği parçaya hiç dokunmadı.
- Bilimsel sınır: Askı ve ölçüler kurgudur. Yük, ısı, elektrik, çocuk ve sağlık işin içindeyse uzman onayı gerekir. Claude’daki 3B parça şablonu deneme sürümündedir ve ücretli bireysel paketlerde açılır (01.01.2027).
- Çıkarım: Resim istemiyoruz, ölçüsü değişen parça istiyoruz.
- Kaynak: [Text2CAD: yazıdan teknik çizime](https://huggingface.co/papers/2409.17106) · [Claude’da 3B parça şablonu](https://support.claude.com/en/articles/9487310-what-are-artifacts-and-how-do-i-use-them)

## 196. 56 yıl sonra eksilen bir çarpma
- Öğrenme hedefi: Modelin öneri, bilgisayarın sınav olduğu keşif yolunu gerçek bir sonuçla anlatabilmek.
- Ana kavram: Denetlenebilir keşif.
- Görsel mekanizma: Her küp bir çarpmadır. 64 küpün on beşi düşer, kalan 49’dan bir tanesi daha yerinden çıkar.
- Formül: `\omega=\log_4 r,\qquad \text{iş}\propto N^{\omega}` · semboller: `r` 4 × 4 için gereken çarpma: 64, 49, 48; `\omega` büyüme üssü: 3; 2,81; 2,79; `N` büyük tablonun kenarı; `\propto` ile orantılı: yöntem iç içe uygulanınca
- Günlük örnek: Her gün yürüdüğümüz yolda, yıllar sonra bir kestirme buluruz.
- Benzetmenin sınırı: Kestirmeyi yürüyüp görürüz. Bu kestirmenin doğruluğu ise yürüyerek değil, her terimi hesaplayarak gösterilir.
- Bilimsel sınır: 48, önce karmaşık sayılı 4 × 4 tablolar için bulundu; aynı yıl kesirli katsayılarla da gösterildi. Yalnız 0 ve 1 ile hesapta 47 yol 2022’den beri biliniyor. Tek çarpmanın eksilmesi günlük bilgisayarı duyulur biçimde hızlandırmaz. Bu yol, yalnız sonucu kendiliğinden sınanabilen sorularda işler.
- Çıkarım: Model öneriyor, hesap karar veriyor.
- Kaynak: [AlphaEvolve makalesi](https://huggingface.co/papers/2506.13131) · [Kesirli katsayılarla 48 çarpma](https://arxiv.org/abs/2506.13242) · [Sonuçlar ve doğrulama kodu](https://raw.githubusercontent.com/google-deepmind/alphaevolve_results/main/README.md)

## 197. Kanıtı adım adım denetleyen makine
- Öğrenme hedefi: Çok örnek ile kanıt arasındaki farkı ve biçimsel denetimin neyi güvenceye aldığını söyleyebilmek.
- Ana kavram: Biçimsel kanıt.
- Görsel mekanizma: Kırk bir taşın sonuncusu devrilir. Ardından tek sayılı köşeler kareyi büyütür; gönye eksik taşta durur.
- Formül: `\sum_{k=1}^{n}(2k-1)=n^{2}` · semboller: `k` köşenin sırası; `2k-1` k. köşedeki taş: 1, 3, 5, 7…; `n` karenin kenarı; `n^2` karedeki bütün taşlar
- Günlük örnek: Zincirin kilosunu değil, her halkasını yoklarız.
- Benzetmenin sınırı: Halka elde kopar. Denetleyici ise yalnız yazılan önermeye bakar; önerme soruyu yanlış anlatıyorsa kanıt doğru, cevap yanlış olur.
- Bilimsel sınır: Denetlenen şey kanıttır, sorunun doğru yazıldığı değil. Yol hâlâ dar: 2025’te DeepSeek-Prover-V2, üniversite düzeyindeki 658 yarışma sorusunun 47’sini kanıtlayabildi.
- Çıkarım: Kırk örnek umut verir, kanıt söz verir.
- Kaynak: [DeepSeek-Prover-V2, 2. sürüm](https://arxiv.org/abs/2504.21801v2) · [Lean 4 kanıt denetleyicisi](https://raw.githubusercontent.com/leanprover/lean4/master/README.md)

## 198. Bu ders böyle yapıldı
- Öğrenme hedefi: Bölümdeki yolların bu derste nasıl kullanıldığını ve neyin insanda kaldığını söyleyebilmek.
- Ana kavram: Yapılışını açıkça göstermek.
- Görsel mekanizma: Her basamak bir sahnedir ve 5.338 taş iki yüz basamağa dağılır. Kule, sürümlerin sırasıyla büyür.
- Formül: `\bar n=\frac{N}{S},\qquad v=\frac{S-S_0}{g}` · semboller: `N` modelin ve kulenin taşı: 5.338; `S_0,\ S` ilk ve son sahne sayısı: 7 ve 200; `\bar n` basamak başına taş; `g,\ v` gün sayısı ve günde eklenen sahne
- Günlük örnek: Açık mutfaklı lokantada yemeğin nasıl piştiğini masadan görürüz.
- Benzetmenin sınırı: Mutfağı görmek yemeği lezzetli yapmaz. Yapılışını bilmek de içeriğin doğruluğunu garanti etmez; kaynakları ayrıca açıp bakmak gerekir.
- Bilimsel sınır: Sayılar deponun geçmişinden okundu (27.12.2026 – 01.01.2027). Ses ve müzik kulakla değil, ölçümle denetlendi.
- Çıkarım: Ustalık, aleti değil işi yönetmektir.
- Kaynak: Git geçmişi: sahne sayıları ve kayıtlar. · [Dersin kaynak kodu](https://github.com/mustafaras/ai-literacy)

## 199. Dersin gökyüzü haritası
- Öğrenme hedefi: Dersin dokuz bölümünü ve aralarındaki bağı bir bakışta hatırlayabilmek.
- Ana kavram: Bütünün özeti.
- Görsel mekanizma: Her düğüm bir sahne, dokuz takımyıldız dokuz bölümdür. Aralarındaki ince çizgiler, bir sahnenin başka sahnede kullanılan fikridir.
- Günlük örnek: Gezi dönüşü fotoğraflara bakarken hangi sokağın nereye çıktığını o zaman anlarsınız.
- Benzetmenin sınırı: Fotoğraf değişmez. Bu alan değişir; haritanın kenarı her yıl yeniden çizilir.
- Bilimsel sınır: Bağlantılar öğretim amacıyla seçildi; bilimsel bir atıf ağı değildir.
- Çıkarım: Anlatabildiğiniz kadarını öğrendiniz.
- Kaynak: src/sira.ts.

## 200. Karar sizde kalsın
- Öğrenme hedefi: Dersin üç alışkanlığını kendi sözleriyle söyleyebilmek.
- Ana kavram: Doğru soru, doğru araç, doğrulama.
- Görsel mekanizma: Üç iri basamak taşı yerine oturur: açık soru, araçla hesap, kaynaktan doğrulama. Üçüncüden sonra yol üç yöne açılır ve boş kalır; oradan sonrası izleyenindir.
- Günlük örnek: Haritayı öğrenen yolunu kendi seçer; harita onun yerine yürümez.
- Benzetmenin sınırı: Haritadaki yol pek değişmez. Yapay zekâ araçları hızla değişir; bu dersin tarihini aklınızda tutun.
- Bilimsel sınır: Modeller, fiyatlar ve özellikler 27.12.2026 ile 01.01.2027 arasında doğrulanmıştır. Kaynakların tamamı sunumla birlikte verilen kaynak listesindedir.
- Çıkarım: Soruyu açık kurun, araçla hesaplayın, kaynağından doğrulayın.
- Kaynak: Dr. Mustafa Raşit Şahin. · [mustafaras.github.io](https://mustafaras.github.io/)
