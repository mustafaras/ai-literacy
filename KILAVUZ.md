# Kullanım kılavuzu

## Akış
Her sahne aynı sırayı izler:

1. **Soru.** Ekranda birkaç saniye kalır; biten sahnenin taşları dağılıp sorunun konusuna uyan gerçek bir yasayı canlı çizer (on iki yasa, altmış ayrı görüntü); cevap aynı taşlardan toplanır. `→` ile beklemeden geçersiniz.
2. **Sahne.** Her `→` bir adım ilerletir. Formüllü sahnelerde altta formül, sayılarla açılımı ve sembolleri durur.
3. **Bilim sayfası.** Birbirine dayanan ifadeler, günlük örnek, gösterimin sınırı ve kaynak. `B` ile bütün sunumda atlanır.

Son sahnenin sonunda `→` soru ekranını açar; dinleyicilerle konuşurken ekran yaşamaya devam eder.

Yeni bölümde tam ekran bölüm kapağı açılır ve siz ilerletene kadar bekler.

## Derse hazırlık
1. [Sürümler sayfasından](https://github.com/mustafaras/ai-literacy/releases) `Genesis_V9_Sunum_offline.html` dosyasını indirip sunum yapılacak bilgisayara kopyalayın.
2. Chrome veya Edge ile açın, `F` ile tam ekran yapın.
3. Birkaç sahneyi o bilgisayar ve projektörde önceden deneyin. Yavaşsa adresin sonuna `?az-hareket`, 3B hiç açılmıyorsa `?2d` ekleyin.
4. `ornek-dosyalar` klasörünü katılımcılara dağıtın.
5. Kısa sunumda `B` ile bilim sayfalarını kapatın. Seçiminiz hatırlanır.

## Tuşlar
| Tuş | İşlev |
|---|---|
| → veya Boşluk | Sonraki adım |
| ← | Önceki adım |
| PageDown / PageUp | Sonraki / önceki sahne |
| Home / End | İlk / son sahne |
| B | Bilim sayfalarını göster ya da atla |
| N veya rakam | Sahne bulucu: numara ya da sözcükle sahneye gider, ders yolunu seçer |
| D | Kapanış bölümü: kapak, dersin üç toplamı, ardından müzik, kente dönüş ve teşekkür. Müzikte tek telin titreşimi, telin oranları, on çalgılık orkestra (Pachelbel, Kanon; yaklaşık 2 dakika 45 saniye) ve kemancı. Bütün ses sayfada tek formülden hesaplanır. Son sahneden sonra, soru ekranından hemen önce kendiliğinden gelir; → ile ilerler. Müziği → ile geçen de dönüşü baştan görür |
| G | Ara ve soru ekranı: taşlar yedi denklemi sırayla çizer. Aynı tuş, Esc ya da oklar kapatır |
| T | Tema: Açık → Koyu → Zümrüt |
| F | Tam ekran |
| P | Durdur, sürdür: sahne, anlatıcı, müzik ve geri sayım birlikte durur. Alt çubuktaki ❚❚ düğmesi aynı işi yapar |
| W | Sunucu ekranı: ayrı pencerede konuşma notu, sıradaki sahne ve kalan süre |
| O | Otomatik akış |
| S | Anlatıcı: sunumu sesli anlatır, sahneleri kendisi ilerletir (yalnız Türkçe) |
| V | Anlatıcının sesi: erkek ya da kadın |
| M | Müzik ve geçiş efektleri |

**Belirli bir sahneye gitmek:** `N` tuşuna basın ya da doğrudan sahne numarasını yazın, Enter ile gidin. Sözcükle de aranır: “yanlış alarm” gibi. Sayaca ya da ilerleme çizgisine tıklamak da olur. Adresle açmak için `#48-1` yazın: 48. sahnenin ilk adımıdır.

**Tema:** Sağ alttan da seçilir ve hatırlanır. Belirli bir temayla açmak için `?tema=acik`, `?tema=koyu` ya da `?tema=forge` ekleyin. Aydınlık salonda açık temayı kullanın.

## Dil
Sağ üstteki **TR · EN · DE** düğmeleri dili değiştirir; sayfa aynı sahnede yeniden açılır ve seçim hatırlanır. Belirli bir dille açmak için adresin sonuna `?dil=en`, `?dil=de` ya da `?dil=tr` ekleyin.

- Örnek model Türkçe cümlelerle eğitildi. Öteki dillerde sözcükleri çevirisiyle görünür, sayılar aynıdır.
- Örnek dosyalar üç dilde ayrı klasördedir: `ornek-dosyalar`, `sample-files`, `beispieldateien`. Kayıtlar ve toplamlar aynıdır.
- Bu kılavuzun İngilizcesi `GUIDE.md`, Almancası `LEITFADEN.md`.

## Anlatıcı
Alttaki **Anlatıcı** düğmesi ya da `S` tuşu bütün dersi seslendirir: 200 sahne, yaklaşık 118 dakika konuşma. Sahneler sözle birlikte ilerler; her bilim sayfası bir iki cümleyle açıklanır. `B` ile kapatırsanız anlatıcı o sayfaları atlar.

- **Ses yükseklikleri:** Anlatıcı ve Müzik düğmelerinin yanındaki ince sürgüler ayrı ayrı ayarlanır; seçiminiz hatırlanır. Telefonda sürgü yoktur, cihazın ses tuşu kullanılır.

- **Ses seçimi:** Yanındaki “Erkek ses” düğmesine basın ya da `V` tuşunu kullanın; kadın sese geçer. Erkek ses varsayılandır, seçiminiz hatırlanır. İki ses de yapay zekâ ile üretilmiştir; dinleyicilere söyleyin.
- Ders yolu seçiliyse anlatıcı yalnız o yolun sahnelerini okur.
- Ok tuşlarıyla atlayabilir, ❚❚ düğmesi ya da `P` ile durdurabilirsiniz; aynı düğme kaldığı yerden sürdürür. `S` anlatıcıyı kapatır, sunum olduğu yerde kalır.
- **İnternette** ses, bölüm bölüm kendiliğinden iner.
- **İnternetsiz** kullanmak için `Genesis_V9_Sunum_anlaticili.html` dosyasını açın. Öteki dosyada ses yoktur.

## Sunucu ekranı
`W` tuşu ya da `N` ekranındaki “Sunucu ekranı” düğmesi ikinci bir pencere açar. Onu kendi ekranınıza, sunumu projektöre alın.

- Konuşma notu, bulunduğunuz adım, sıradaki sahne ve sorusu görünür.
- Ders yolu seçiliyse kalan süre ve tempo da yazar: “3 dk geridesiniz” gibi. Durdurunca süre de durur.
- Oklar ve `P` o pencerede de çalışır. Pencere açılmazsa tarayıcıda açılır pencereye izin verin.

## Dinleyiciye sorular
Her bölümde bir kez sahne durur ve salona üç seçenekli bir soru sorulur (8, 33, 48, 83, 92, 111, 133, 176 ve 192. sahneler). Sekiz saniyelik geri sayım akar; `→` cevabı gösteren adıma geçer, `←` soruyu kapatır. Anlatıcı açıkken soruyu o sorar ve sonra kendi ilerler.

## Doruk anlar
Beş sahnede (1, 33, 48, 52 ve 196) ikincil yazılar çekilir, müzik yükselir. Altıncısı müzikten sonraki dönüştür. Bu birkaç saniyede siz de susun.

Kent derste yalnız iki kez görünür:

- **Açılış (1. sahne, 14 saniye):** Tek taş yerine oturur, 5.338 taş onun çevresinde halka halka iner. Anlatıcı açıkken hareket sözü izler. İlk tuş ya da dokunuş filmi hızla sonuna götürür, sıradaki sahneye geçmez.
- **Dönüş (müzikten sonra):** Müziğin taşları aynı kenti dıştan içe yeniden kurar. Kamera tam tepeden bakarken kent kendi planına dönüşür, sonra iner ve ilk taşın yanında durur. Bakır renkli tek taş odur. Ardından teşekkür gelir.

## Elde kalan kart
“Üç alışkanlık” kartı `kart/kart.pdf` dosyasındadır (A5, yazdırılabilir). Son “Sorularınız” ekranındaki karekod aynı kartı ve ders dosyalarını telefonda açar.

## Müzik ve efektler
**Müzik** düğmesi ya da `M` tuşu çok hafif bir fon müziğini ve geçiş efektlerini açıp kapatır. Anlatıcı açılınca kendiliğinden gelir; kapatırsanız kapalı kalır. Üç dilde de çalışır.

- Müzik döngü değildir: piyano, yaylı ve çello kayıtlarıyla o anda bestelenir. Notaları dersteki küçük modelin sayıları seçer.
- Her bölümün tonu başkadır. Anlatıcı konuşurken müzik geri çekilir.
- Salonda konuşurken dikkat dağıtıyorsa `M` ile kapatın.

## Telefonda
- **Yatay tutmak en iyisidir:** Bilgisayardaki düzenin aynısı görünür.
- **Dik tutunca** nesne üstte, yazı altta durur; yazı bölümü aşağı kaydırılır.
- Sağa ya da sola kaydırmak bir adım geri ya da ileri gider. Alttaki oklar da aynı işi yapar.
- Sağ alttaki üç renkli nokta temayı değiştirir.

<!-- otomatik: node tools/belge.mjs yazar, elle değiştirmeyin -->
## Bölümler
| Bölüm | Sahneler |
|---|---|
| Temeller | 1–14 |
| Öğrenme | 15–38 |
| Dil modeli | 39–69 |
| Riskler | 70–86 |
| Model seçmek | 87–101 |
| Kurulum ve fiyatlar | 102–118 |
| Araçları yönetmek | 119–159 |
| İş yerinde uygulama | 160–179 |
| İleri kullanım | 180–200 |

## Hazır yollar
200 sahne tek oturum için uzundur.

- **Herkes için, 47 dakika** (bilim sayfaları kapalı): 1, 3, 4, 7, 14, 39, 42, 48, 55, 70, 75, 80, 81, 83, 86, 90, 161, 162, 166, 176, 179, 180, 200.
- **Yöneticiler için, 42 dakika** (bilim sayfaları kapalı): 1, 14, 70, 72, 73, 76, 77, 82, 83, 90, 92, 98, 100, 175, 176, 177, 178, 192, 200.
- **Kurulum ve fiyat, 30 dakika** (bilim sayfaları kapalı): 1, 14, 90, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118, 121, 200.
- **Araç dersi, 60 dakika:** 1, 87, 90, 91, 94, 200 ve 119–156.
- **Bilim dersi, 93 dakika** (bilim sayfaları açık): 1, 7, 8, 9, 16, 17, 18, 19, 25, 26, 32, 33, 34, 35, 36, 43, 44, 48, 51, 54, 55, 57, 64, 67, 73, 76, 84, 89, 174, 175, 177, 197, 200.
- **Tam eğitim, 9 oturum:** her bölüm bir oturum.

Yolu sunumda seçmek için `N` tuşuna basın ya da adresin sonuna `?yol=herkes`, `?yol=yonetici`, `?yol=kurulum`, `?yol=arac`, `?yol=bilim` ekleyin; ileri ve geri tuşları yalnız o sahnelerde gezer.

Süreler tahminidir; ilk dersten sonra kendi hızınıza göre düzeltin.

Araç ekranları canlı değildir: internet, hesap ya da kurulum istemez. Her tuşta bir adım oynar, geri tuşuyla geri sarılır.

## Bütün sahneler
### Temeller
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 1 | Yeni başlayanlar için · Yapay Zekâ Okuryazarlığı | — |
| 2 | Seksen yılın dokuz durağı | Bu fikir ne zaman doğdu? |
| 3 | İç içe dört ad | Bunca ad aynı şeyi mi anlatıyor? |
| 4 | Kural mı, öğrenme mi? | Makine ne yapacağını nereden biliyor? |
| 5 | Anlamadan konuşan ilk program | Yalnız kuralla konuşmak mümkün mü? |
| 6 | Nöron ne zaman “evet” der? | Öğrenen makinenin ilhamı neydi? |
| 7 | Yapay nöron | O hücre kâğıda nasıl döküldü? |
| 8 | Tek çizgi yetmez | Tek nöron her soruyu çözer mi? |
| 9 | Eğrisiz ağ, tek katmandır | Katmanları üst üste koymak neden işe yarar? |
| 10 | Nöronlar ağ olunca | Peki çok sayıda nöron birleşirse? |
| 11 | Resim bir sayı tablosudur | Ağın girişine bir resim nasıl verilir? |
| 12 | Kenar arayan küçük pencere | Bunca sayının içinde kenar nasıl bulunur? |
| 13 | Nobel’e giden fikir | Ağ, eksik bir şekli tamamlayabilir mi? |
| 14 | Model nedir? | Öyleyse model dediğimiz tam olarak ne? |

### Öğrenme
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 15 | Bir hata, bir düzeltme | Tek bir sayı nasıl düzelir? |
| 16 | Öğrenmek, yokuş aşağı yürümektir | İki ayar olunca hangi yöne gidilir? |
| 17 | Adım ne kadar büyük olmalı? | Yokuşu daha hızlı inebilir miyiz? |
| 18 | Dar vadide hız biriktirmek | Vadi dar ve uzunsa ne yapmalı? |
| 19 | Hata geriye doğru yürür | Binlerce ağırlıkta suçlu nasıl bulunur? |
| 20 | Bir modeli gerçekten eğittik | Bunu yüzlerce kez yaparsak ne olur? |
| 21 | Daha büyük mü, daha çok okumuş mu? | Daha iyisi için büyütmek yeter mi? |
| 22 | Bir modeli eğitmek kaç işlem? | Bu kadar öğrenmenin hesabı ne kadar? |
| 23 | Sınav sorusunu önceden göstermeyin | Öğrendiğini nasıl sınarız? |
| 24 | Ezber başka, öğrenme başka | Eğitimde tam puan almak iyi mi? |
| 25 | Fazla basit ile fazla karmaşık arasında | Ne kadar karmaşık bir model yeterli? |
| 26 | Sadeliğe verilen ödül | Ezberi baştan önleyebilir miyiz? |
| 27 | Kimse söylemeden gruplamak | Doğru cevap hiç yoksa ne öğrenilir? |
| 28 | Ödülle öğrenmek | Yalnız ödül vererek öğretilebilir mi? |
| 29 | İki soruda karar | Kararını açıkça gösteren bir yöntem var mı? |
| 30 | Aynı özet, dört ayrı hikâye | Özet sayılara güvenebilir miyiz? |
| 31 | Kaç örnek yeter? | Ortalamaya ne zaman güvenilir? |
| 32 | Kanıt geldikçe inanç değişir | Az veriyle ne kadar emin olabiliriz? |
| 33 | Yakalama %90, ama alarmların çoğu yanlış | %90 yakalama gerçekte ne demek? |
| 34 | Her yakalayışın bir yanlış alarmı var | Eşiği oynatınca ne kazanır, ne kaybederiz? |
| 35 | Belirsizlik ölçülebilir | Belirsizliğin bir birimi var mı? |
| 36 | İki dağılım ne kadar farklı? | Tahmin ile gerçek arasındaki fark nasıl ölçülür? |
| 37 | Genel modelden işe uygun modele | Genel bir model bizim işimize nasıl uyar? |
| 38 | Bütün modeli değiştirmeden uyarlamak | Uyarlamak için her şeyi değiştirmek şart mı? |

### Dil modeli
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 39 | Metin parçalara ayrılır | Model bir cümleyi nasıl görür? |
| 40 | Harf önce bayta döner | Harfler makinede nasıl saklanır? |
| 41 | Sözcüklerin yedide biri, metnin yarısı | Her sözcük aynı sıklıkta mı geçer? |
| 42 | Yalnız son sözcüğe bakarsanız | Sonraki sözcüğü saymakla bulabilir miyiz? |
| 43 | Her sözcüğün bir adresi var | Bir sözcüğün anlamı sayı olabilir mi? |
| 44 | Yakınlık, aradaki açıdır | İki anlamın yakınlığı nasıl ölçülür? |
| 45 | Sıranın da bir imzası var | Sözcüklerin sırası nereden belli olur? |
| 46 | İmza, uzaklığı da söyler | İmzalar iki sözcüğün uzaklığını söyler mi? |
| 47 | Matris çarpımı: bir hücre nasıl oluşur? | Bu sayılar birbirini nasıl etkiler? |
| 48 | Dikkat: kimi dinlemeli? | Bir sözcük hangi sözcüğe bakmalı? |
| 49 | Aynı cümleye dört ayrı bakış | Tek bir bakış yeter mi? |
| 50 | Uzun metin neden pahalıdır? | Herkes herkese bakarsa bedeli ne olur? |
| 51 | Transformer bloğu: ana yol ve iki sapak | Bakıştan sonra bilgi nereye gider? |
| 52 | Kara kutuyu açalım | Bütün parçaları bir arada görebilir miyiz? |
| 53 | Kararın ham puanı | Son karar hangi sayılardan çıkıyor? |
| 54 | Puan nasıl paya dönüşür? | Ham puan nasıl yüzdeye döner? |
| 55 | En olası olan mı, çekilişte çıkan mı? | Hep en yüksek puan mı kazanır? |
| 56 | Zayıf adayları masadan kaldırmak | Saçma sözcükler nasıl elenir? |
| 57 | Model kaç seçenek arasında kaldı? | Model aslında ne kadar kararsız? |
| 58 | Cümle, her seferinde bir parça | Tek sözcükten cümleye nasıl geçilir? |
| 59 | Beş cevap, bir oy | Aynı soruyu beş kez sormak işe yarar mı? |
| 60 | Aynı sözcük, iki ayrı yol | Bağlam bir sözcüğü ne kadar değiştirir? |
| 61 | Kara kutuyu deneyle sınamak | Kararın nedenini nasıl kanıtlarız? |
| 62 | Aynı hesabı iki kez yapmamak | Uzun cevap neden daha pahalı? |
| 63 | Herkes değil, gereken iki uzman | Modelin tamamı her soruda çalışır mı? |
| 64 | Sayıları yuvarlayıp küçültmek | Büyük bir model küçük makineye sığar mı? |
| 65 | Önce belgeyi bulmak, sonra cevaplamak | Model bizim belgemizi nasıl kullanır? |
| 66 | Resim de sayıya dönüşür | Aynı makine resmi de okuyabilir mi? |
| 67 | Resmi bilerek bozmak | Üretmeyi öğrenmek için neden bozuyoruz? |
| 68 | Gürültüden görüntüye | Peki resmi nasıl üretir? |
| 69 | Modelin çalışma masası | Bir oturumda ne kadarını aklında tutar? |

### Riskler
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 70 | Akıcı ama yanlış | Akıcı bir cevap doğru cevap mıdır? |
| 71 | Uzun işte küçük hata büyür | Küçük bir hata uzun işte ne olur? |
| 72 | Emin ses, doğru ses değildir | Emin konuşuyorsa inanalım mı? |
| 73 | %75 başarı, ama kaç denemede? | Aynı yüzde aynı güveni verir mi? |
| 74 | Uzun belgede kaybolan sayfa | Uzun belgenin tamamını okur mu? |
| 75 | Aynı sayı, iki ayrı izlenim | Doğru sayıyla yanıltılabilir miyiz? |
| 76 | Toplam doğru, sonuç ters | Toplam sayı bizi ters yöne götürebilir mi? |
| 77 | Verideki haksızlık cevaba geçer | Geçmişin haksızlığı nereye gider? |
| 78 | Kopyanın kopyası | Yapay veriyle eğitirsek ne olur? |
| 79 | Rüzgâr nereden eserse | Bize hoş geleni mi söylüyor? |
| 80 | Belgenin içindeki emir | Okuduğu belge ona emir verebilir mi? |
| 81 | Tanıdık ses kanıt değildir | Tanıdığım ses gerçekten o mu? |
| 82 | İşe yaramayan veriyi hiç vermeyin | Ona hangi bilgiyi vermeliyim? |
| 83 | Üç bilgi, bir kişi | Adı silmek kişiyi gizler mi? |
| 84 | Sayıyı biraz bulandırmak | Sayıyı yayımlayıp kişiyi koruyabilir miyiz? |
| 85 | Her cevabın bir elektriği var | Bir cevabın çevreye bedeli var mı? |
| 86 | Güzel rapor, yanlış toplam | Öyleyse neye güveneceğiz? |

### Model seçmek
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 87 | Model motorsa, araba nerede? | Kullandığım şey model mi, araç mı? |
| 88 | Aynı anda altmış dört el | Bu kadar hesap nasıl anında bitiyor? |
| 89 | Bin işlemci neden bin kat hız etmez? | Daha çok işlemci hep daha hızlı mı? |
| 90 | Önce işi tartın, sonra modeli seçin | Model seçmeye nereden başlanır? |
| 91 | Üç ayrı düğme | Seçerken hangi ayarlar elimde? |
| 92 | Aynı iş, 80 kat fark | Aynı işin bedeli ne kadar değişir? |
| 93 | Önce ucuz, gerekirse pahalı | Hem ucuz hem iyi olabilir mi? |
| 94 | Büyük işi parçalayın, her parçayı ehline verin | Tek bir işi modellere bölebilir miyiz? |
| 95 | Puan tablosu nasıl okunur? | Puan tablosu bana ne söyler? |
| 96 | Aynı fiyata daha iyisi var mı? | Fiyatı ve puanı birlikte nasıl okurum? |
| 97 | Yeni sürüm, eski sınav | Yeni sürüm bizim işte de daha mı iyi? |
| 98 | 9’dan 11’e çıktı. Şans olabilir mi? | Bu artış gerçek mi, rastlantı mı? |
| 99 | İndirilebilir model ne demek? | Modeli kendi bilgisayarımda çalıştırabilir miyim? |
| 100 | Verim nereye gidiyor? | Yazdıklarım nereye gidiyor? |
| 101 | Hangi işe hangi araç? | Sonuç: hangi işe hangisi? |

### Kurulum ve fiyatlar
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 102 | Kapıların gerçek adları | Hangi uygulamayı indireceğim? |
| 103 | İki sohbet ekranı, aynı üç düğme | Sohbet ekranında nereye bakmalıyım? |
| 104 | İndirmeden önce adresi okuyun | İndirdiğim sayfa gerçekten onların mı? |
| 105 | Claude’u bilgisayara kurmak | Claude bilgisayara nasıl kurulur? |
| 106 | ChatGPT’yi bilgisayara kurmak | ChatGPT’nin masaüstü uygulaması nerede? |
| 107 | Önce boş bir çalışma masası: VS Code | IDE için önce neyi kurarım? |
| 108 | Eklentiyi adından değil yayıncısından tanıyın | Bu ekrana ajan nasıl eklenir? |
| 109 | Claude Code: tek satırla kurulum | Claude Code komut satırına nasıl kurulur? |
| 110 | Codex CLI: aynı yol, başka anahtar | Codex için hangi komutu yazarım? |
| 111 | Üç kapıya bir abonelik | Her kapı için ayrı mı ödeyeceğim? |
| 112 | Claude: sıfırdan iki yüz dolara dört basamak | Claude ayda ne kadar? |
| 113 | ChatGPT: Codex’in açıldığı basamak | ChatGPT ayda ne kadar? |
| 114 | Google ve GitHub’ın basamakları | Google ve GitHub ne sunuyor? |
| 115 | Büyük paket ucuz değildir, yalnızca büyüktür | Üst pakete ne zaman geçmeli? |
| 116 | On kişilik ekibin aylık faturası | On kişilik ekip ayda ne öder? |
| 117 | Kime hangi paket? | Öyleyse hangisiyle başlamalıyım? |
| 118 | İlk yirmi dakika | İlk yirmi dakikada ne yapmalı? |

### Araçları yönetmek
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 119 | Dört kapı, aynı model | Modele nereden ulaşırım? |
| 120 | Sohbet mi, proje mi? | Her iş için yeni sohbet mi açmalı? |
| 121 | Masaüstü uygulamasını kurmadan önce üç seçim | Uygulamayı kurarken neye karar veririm? |
| 122 | Kapağı kapatınca iş durur mu? | Kapağı kapatınca iş sürer mi? |
| 123 | İki iş, iki oturum | Aynı anda iki iş yürütebilir miyim? |
| 124 | Siz gelmeden hazır olan özet | Ben gelmeden iş başlayabilir mi? |
| 125 | Ekranı kullanmak son çaredir | Ajan ekranımı benim gibi kullanabilir mi? |
| 126 | Bir klasör, bir işin hafızası | Ajan dosyalarımı nasıl bulur? |
| 127 | “Dikkatli ol” bir kural değildir | Kurallarımı ona nasıl anlatırım? |
| 128 | Dosyalarınızla aynı ekranda | Belgeyi ve ajanı birlikte görebilir miyim? |
| 129 | Önce planı okuyun, sonra “başla” deyin | Başlamadan önce ne yapacağını görebilir miyim? |
| 130 | “Şuraya bak” yerine satırı gösterin | Tam olarak nereyi kastettiğimi nasıl gösteririm? |
| 131 | Hatayı anlatmayın, gösterin | Çıkan hatayı ona nasıl anlatırım? |
| 132 | Kimsenin dokunmadığı eski makro | Eski makroyu bozmadan nasıl devralırım? |
| 133 | Kabul etmeden önce iki satırı okuyun | Neyi değiştirdiğini nasıl denetlerim? |
| 134 | Düzeltmeyi satırın üstüne yazın | Birden çok düzeltmeyi nasıl iletirim? |
| 135 | Aynı iş, dört ayrı serbestlik | Ona ne kadar serbestlik vermeliyim? |
| 136 | Geri almanın da bir sınırı var | Yanlış giderse geri dönebilir miyim? |
| 137 | Komut satırında ilk oturum | Komut satırı nasıl açılır? |
| 138 | Altı komut işin çoğunu görür | Hangi komutları bilmem yeter? |
| 139 | Akışı bozmayan altı kısayol | Çalışırken araya nasıl girerim? |
| 140 | Ekran görüntüsünden tabloya | Elimde yalnız ekran görüntüsü varsa ne yaparım? |
| 141 | Özetlemek başka, temizlemek başka | Oturum dolunca ne yapmalı? |
| 142 | Hangi komuta “evet” dersiniz? | Hangi izne “evet” denir? |
| 143 | Bir kez kurun, her ay çalıştırın | Her ay yinelenen işi nasıl kurarım? |
| 144 | Yazılı kural başka, kilit başka | Yazdığım kural onu gerçekten durdurur mu? |
| 145 | Rica değil, kilit: kanca | Kuralı unutmasını nasıl önlerim? |
| 146 | Soru sormadan çalışan kip | Başında durmadan çalışabilir mi? |
| 147 | Kırk dosya, tek satır | Aynı işi kırk dosyaya nasıl yaptırırım? |
| 148 | Üçüncü kez anlatıyorsanız yazın | Aynı şeyi hep yeniden mi anlatacağım? |
| 149 | Dört sözcük, dört ayrı iş | Araç, beceri, ajan: fark ne? |
| 150 | Model istemez, form doldurur | Model bir aracı nasıl kullanır? |
| 151 | Dene, bak, düzelt | İlk denemede olmazsa ne yapar? |
| 152 | İşi bölmek ne zaman işe yarar? | Büyük iş yardımcılara bölünür mü? |
| 153 | Takıldığınızda dört soru | Takıldığında nereye bakmalı? |
| 154 | “Yaptım” bir kanıt değildir | “Yaptım” deyince inanmalı mıyım? |
| 155 | Biri yazsın, öteki denetlesin | İki aracı birlikte nasıl kullanırım? |
| 156 | Sohbet biter, iş kalır | Oturum kapanınca ne kalır? |
| 157 | Masaüstü için altı hazır iş | Yarın masaüstünde neyle başlayabilirim? |
| 158 | IDE için altı hazır iş | Kod yazmıyorum; IDE işime yarar mı? |
| 159 | Komut satırı için altı hazır iş | Komut satırında ilk neyi denemeliyim? |

### İş yerinde uygulama
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 160 | Beş ekip, benzer işler | İş yerinde bu kimin işine yarar? |
| 161 | İyi istek dört ayak üstünde durur | İyi bir istek nasıl yazılır? |
| 162 | Açık talepleri süzün, sıralayın, doğrulayın | İlk işimiz: açık talepler ne tutuyor? |
| 163 | Tutmayan iki satır nerede? | İki liste neden tutmuyor? |
| 164 | Altmış ödemeden hangisine bakmalı? | Hangi ödemeye önce bakmalıyım? |
| 165 | Temizlemek, silmek değildir | Bozuk tabloyu silmeden nasıl düzeltirim? |
| 166 | Cevap hangi sayfada? | Cevabın yerini de gösterebilir mi? |
| 167 | Tek sözcük süreyi değiştirir | İki sürüm arasında ne değişti? |
| 168 | Bir cümleyi üçe bölmek | Okuyan bu yazıyı anlar mı? |
| 169 | Taslak modelden, imza sizden | Resmî yazıyı ona bırakabilir miyim? |
| 170 | Mesaj doğru masaya | Mesajı doğru ekibe o yollasın mı? |
| 171 | Gerçek veriden bilgi notu | Gerçek bütçeden ne okuyabilirim? |
| 172 | Gelecek ay kaç talep gelir? | Gelecek ayı öngörebilir miyim? |
| 173 | Aynı duraklar, üçte bir yol | Aynı duraklar daha kısa gezilir mi? |
| 174 | Kuyruk neden birden patlar? | Gişe neden birden tıkanır? |
| 175 | Eşiği bedel belirler | Alarm eşiğini kim, neye göre koyar? |
| 176 | Kazancı kontrolle birlikte hesaplayın | Gerçekten zaman kazandım mı? |
| 177 | Hangi işi tek tek kontrol etmeli? | Her çıktıyı tek tek okumalı mıyım? |
| 178 | İstekten onaya altı durak | Bütün adımlar birlikte nasıl akar? |
| 179 | On dakikada bir iş çözün | Şimdi siz yapabilir misiniz? |

### İleri kullanım
| No | Sahne | Cevapladığı soru |
|---|---|---|
| 180 | Tek cümleden çalışan araç | Kod bilmeden küçük bir araç yapabilir miyiz? |
| 181 | Önce sınavı yazıyoruz | Ajan işin bittiğini nereden bilsin? |
| 182 | Yaptığına bakıp düzelten ajan | Ajan kendi yaptığına bakabilir mi? |
| 183 | Planı önce biz delelim | Planın zayıf yerini kim bulacak? |
| 184 | Aynı işi beş kez yaptıralım | Beş ayrı deneme, tek denemeden iyi mi? |
| 185 | Planlayan, yapan, sınayan | Ajanlar ekip gibi çalışabilir mi? |
| 186 | Gece çalışan iş, sabah teslim | Biz uyurken iş ilerler mi? |
| 187 | İş bilgisayarda, onay cepte | Yoldayken bilgisayardaki işi yönetebilir miyiz? |
| 188 | Bavulu biz hazırlıyoruz | Her belgeyi vermek daha mı iyi? |
| 189 | En iyi istem çoğalıyor | İstem kendi kendini iyileştirebilir mi? |
| 190 | Eksik aleti kendisi yapıyor | Gereken alet yoksa ajan ne yapar? |
| 191 | On bin mesajın haritası | On bin mesajda ne konuşulduğunu nasıl görürüz? |
| 192 | Kararı önce ikizinde deniyoruz | Kararı uygulamadan önce deneyebilir miyiz? |
| 193 | Yayımlamadan önce yirmi dört okur | Yazımızı okurdan önce kime okuturuz? |
| 194 | Yürürken anlattık, plan hazır | Konuştuklarımız kendiliğinden plana dönüşür mü? |
| 195 | Cümleden elle tutulan parçaya | Yazdığımız cümle elle tutulur mu? |
| 196 | 56 yıl sonra eksilen bir çarpma | Yapay zekâ yeni bir şey bulabilir mi? |
| 197 | Kanıtı adım adım denetleyen makine | Cevabın doğruluğu kesin olarak gösterilebilir mi? |
| 198 | Bu ders böyle yapıldı | Peki bu ders nasıl yapıldı? |
| 199 | Dersin gökyüzü haritası | Bugün hangi yoldan geçtik? |
| 200 | Karar sizde kalsın | Son söz kimin? |

## Kısaltmalar
| Kısaltma | Uzun hâli | Anlamı |
|---|---|---|
| AI | Artificial Intelligence | yapay zekâ |
| API | Application Programming Interface | programların modele bağlandığı kapı |
| CLI | Command-Line Interface | komut satırı |
| CSV | Comma-Separated Values | virgülle ayrılmış düz tablo dosyası |
| FFN | Feed-Forward Network | ileri beslemeli ağ katı |
| FTC | Federal Trade Commission | ABD Federal Ticaret Komisyonu |
| GB | gigabayt | yaklaşık bir milyar bayt |
| GELU | Gaussian Error Linear Unit | yumuşak köşeli etkinleştirme eğrisi |
| GPT | Generative Pre-trained Transformer | önceden eğitilmiş, metin üreten Transformer |
| ID | identity | kayıt numarası |
| IDE | Integrated Development Environment | dosya, kod ve ajanı bir arada gösteren program |
| IEA | International Energy Agency | Uluslararası Enerji Ajansı |
| JSON | JavaScript Object Notation | programların okuduğu düz veri biçimi |
| KL | Kullback–Leibler | iki dağılım arasındaki farkın ölçüsü |
| KVKK | Kişisel Verilerin Korunması Kanunu | 6698 sayılı kanun; onu uygulayan Kurum da aynı adla anılır |
| LoRA | Low-Rank Adaptation | iki ince tabloyla uyarlama |
| MCP | Model Context Protocol | modeli dış araçlara bağlayan ortak kural |
| NIST | National Institute of Standards and Technology | ABD Ulusal Standartlar ve Teknoloji Enstitüsü |
| PDF | Portable Document Format | her cihazda aynı görünen belge |
| PUE | Power Usage Effectiveness | veri merkezinin toplam elektriğinin sunuculara gidene oranı |
| ReLU | Rectified Linear Unit | eksiyi sıfıra çeken etkinleştirme eğrisi |
| ROC | Receiver Operating Characteristic | her eşikte yakalama ve yanlış alarm oranı |
| AUC | Area Under the Curve | eğrinin altındaki alan; 0,5 yazı tura, 1 kusursuz |
| SNR | Signal-to-Noise Ratio | sinyalin gürültüye oranı |
| TL | Türk lirası | para birimi |
| UTF-8 | Unicode Transformation Format, 8 bit | harfleri bayta çeviren ortak tablo |
| VS Code | Visual Studio Code | Microsoft’un ücretsiz kod düzenleyicisi |
| XOR | exclusive or | “ya o ya bu, ikisi birden değil” |

<!-- /otomatik -->

## 10 dakikalık görev
Sahne numarası yukarıdaki listede “On dakikada bir iş çöz” satırındadır.

1. **3 dakika, iste:** `talepler.csv` için amaç, bağlam, sınır ve çıktı içeren bir istek yazdırın.
2. **4 dakika, hesapla:** Excel'de Durum = Açık süzülür, tarihe göre sıralanır, tutar toplanır: `=ETOPLA(D2:D6;"Açık";C2:C6)`.
3. **3 dakika, doğrula:** T-102, T-103, T-104; 3 kayıt, 750 TL.
4. **Ek:** `kalite_hatasi.csv` içinde T-202 iki kez geçer, T-203'ün tutarı boştur. Toplam kesinleştirilmez, satır silinmez.

Gerçek ya da kişisel veri kullandırmayın.

## Hazır istekler
Masaüstü, IDE ve komut satırı için on sekiz kopyalanabilir istek: `ornek-dosyalar/hazir-istekler.md`. Katılımcılara dağıtabilirsiniz.

## Güncel tutmak
- **Paket fiyatları** (Claude, ChatGPT, Google, Copilot) 31.12.2026 tarihlidir ve yalnız `src/fiyatlar.ts` içindedir. Sayıyı ve `TARIH` satırını değiştirin; `src/icerik/9.ts` ile `anlati/kurulum.txt` metnini düzeltin; `npm test` tutmayan yeri söyler. Dersten önce resmî sayfalara bir kez bakın.
- **Model adları, fiyatlar, puanlar** 27.12.2026 tarihlidir. Değişince `src/deney.ts` içindeki `FIYAT`, `ENDEKS` ve `BOYUT` tablolarını güncelleyip yeniden derleyin.
- **Bir metin** değişirse İngilizce ve Almancası `src/dil/ceviri.json` içinde güncellenir; `node tools/dil.mjs en` eksikleri listeler, test de uyarır.
- **Anlatıcının metni** `anlati/` klasöründedir. Değişince `tools/ses_uret.py` ham sesi üretir, `tools/ses_hizala.py` derse hazırlar (yalnız değişen parçayı üretmek yeter, ötekiler eski kayıttan alınır), `node tools/paketle.mjs` anlatıcılı dosyayı yazar. Kaynaklar ve koşullar: `kaynak/lisans/ses-kaynaklari.txt`.
- **Sahne sırası** değişirse `node tools/belge.mjs` bu kılavuzdaki bütün numaraları yeniler.
