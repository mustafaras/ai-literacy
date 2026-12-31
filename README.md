<div align="center">

[![AI Literacy](yayin/gorsel/paylasim-en.jpg)](https://mustafaras.github.io/ai-literacy/en/)

# AI Literacy · Yapay Zekâ Okuryazarlığı · KI-Kompetenz

**Dr. Mustafa Raşit Şahin**

[**Dersi aç (TR)**](https://mustafaras.github.io/ai-literacy/) · [**Open the course (EN)**](https://mustafaras.github.io/ai-literacy/en/) · [**Kurs öffnen (DE)**](https://mustafaras.github.io/ai-literacy/de/)

[![Yayın](https://github.com/mustafaras/ai-literacy/actions/workflows/yayin.yml/badge.svg)](https://github.com/mustafaras/ai-literacy/actions/workflows/yayin.yml)

</div>

**TR** · Yapay zekânın nasıl öğrendiğini, nerede yanıldığını ve işte nasıl güvenle kullanılacağını 164 etkileşimli 3B sahnede anlatan ücretsiz ders. Sahnelerdeki sayılar gerçek hesaplardan gelir; içinde bu ders için eğitilmiş 5.338 parametrelik küçük bir dil modeli çalışır. Türkçe sesli anlatım vardır.

**EN** · A free course in 164 interactive 3D scenes: how AI learns, where it goes wrong and how to use it safely at work. The numbers on screen come from real calculations, including a 5,338-parameter language model trained for this course. Narration is in Turkish only.

**DE** · Ein kostenloser Kurs in 164 interaktiven 3D-Szenen: wie KI lernt, wo sie irrt und wie man sie bei der Arbeit sicher nutzt. Die Zahlen stammen aus echten Berechnungen, darunter ein eigens trainiertes Sprachmodell mit 5.338 Parametern. Gesprochener Text nur auf Türkisch.

| | |
|---|---|
| ![Neuron](yayin/gorsel/noron.jpg) | ![Gradient descent](yayin/gorsel/vadi.jpg) |
| ![Attention](yayin/gorsel/dikkat.jpg) | ![Inside a transformer](yayin/gorsel/kara-kutu.jpg) |

## Kullanım
- `→` `←` ilerler ve geri gider. `S` anlatıcı, `V` anlatıcı sesi, `M` müzik, `N` ders yolları ve sahne arama, `W` sunucu ekranı, `B` bilim sayfaları.
- Hazır yol: [`?yol=herkes`](https://mustafaras.github.io/ai-literacy/?yol=herkes). Tema: `?tema=acik`, `koyu` ya da `forge`.
- Sayfa bir kez açıldıktan sonra internetsiz de açılır; anlatıcı sesinin yalnız dinlenen bölümleri saklanır.
- Kılavuz: [Türkçe](KILAVUZ.md) · [English](GUIDE.md) · [Deutsch](LEITFADEN.md). Ders dosyaları: [`ornek-dosyalar/`](ornek-dosyalar), [`sample-files/`](sample-files), [`beispieldateien/`](beispieldateien).

## Yayın
`main` dalına giden her değişiklikte `.github/workflows/yayin.yml` testleri çalıştırır, siteyi derler, tarayıcıda dener ve GitHub Pages'e koyar. Bir adım başarısızsa eski sürüm yayında kalır. `v1.0.0` gibi bir etiket gönderilince `surum.yml` internetsiz tek dosyayı sürüm sayfasına ekler.

## Yeniden üretmek
Node 22+ gerekir.
```
npm ci
npm test                       # hesap, kapsam ve içerik testleri
npm run build                  # dist/index.html, tek dosya
node tools/paketle.mjs           # dist/anlaticili.html: iki anlatıcı sesi gömülü tek dosya (yalnız erkek için: paketle.mjs erkek). Sitede ses/<erkek|kadin>/ istenince iner
node tools/belge.mjs           # kaynak/MANIFEST.md ve kapsam envanteri
node tools/denetle.mjs         # bütün evrelerde çakışma, çevrimdışı ve düşük hareket
node tools/dil.mjs en           # çevrilmemiş metinler (en ya da de)
node tools/kadraj.mjs          # kamerayı yeniden ölçer; ardından yeniden derleyin
node tools/gecis.mjs           # geçişte çökme ve okunma süresi
node tools/olc.mjs             # kare süresi
node tools/baglanti.mjs        # kaynak bağlantıları (internet ister)
npm run site                   # _site/: yayın klasörü
node tools/site_dene.mjs       # yayın klasörünü tarayıcıda dener: diller, ses, indirmeler, çevrimdışı
node tools/canli.mjs <adres>    # yayındaki sayfa: sesler, diller, indirmeler
python tools/egitim_izi.py     # modeli yeniden eğitir, ara ağırlıkları ve gradyanı yazar
python tools/anatomi.py        # anatomi verisini yeniden kurar
```
Tarayıcı araçları Windows'ta yüklü Google Chrome'u, başka yerde `CHROMIUM` değişkenindeki tarayıcıyı kullanır (`tools/tarayici.mjs`). `TEMA=koyu` ile tema seçilir.

## Yapı
- `src/sira.ts`: sahne sırası. `src/icerik/`, `src/content.ts`: içerik manifestosu.
- `src/calc.ts`, `src/deney.ts`, `src/data/`: bütün hesaplar. Sahneler sayı uydurmaz, buradan alır.
- `src/theme.ts`: üç tema; renk, malzeme ve ışık tek tablodadır. `src/scenes/parca/`: terazi, çit, tabela gibi gerçek modeller.
- `src/yol.ts`: hazır ders yolları (`?yol=herkes`) ve sahne arama. `src/kisaltma.ts`: kısaltmaların uzun hâlleri, üç dilde.
- `src/ses.ts`: anlatıcı; metin `anlati/`, üretim `tools/ses_uret.py` ve `tools/ses_hizala.py`. `src/sunucu.ts`: sunucu ekranı.
- `src/dil.ts`, `src/dil/ceviri.json`: İngilizce ve Almanca metinler.
- `src/ekran.ts`: animasyonlu uygulama ekranları; komut ve kip adları yalnız burada durur. `src/arac-hesap.ts`: model seçimi hesapları.
- `src/yeni-hesap.ts`: 38 yeni sahnenin hesapları. `src/kabartma.ts`: yaşayan zemin. `src/post.ts`: mozaik geçiş.
- `src/iz.ts`: yalnız harekette görünen 26.690 iz tanesi; duran sahnede sayılan taş yine 5.338'dir.
- `src/tiles.ts`: sunum boyunca yok edilmeyen 5.338 taş. `src/scenes/`: sahne mekanizmaları.
- `kaynak/`: manifest, kapsam, lisanslar. `ornek-dosyalar/`, `sample-files/`, `beispieldateien/`: üç dilde uygulama dosyaları.

## Veri ve lisans
- Kapaktaki şehir: Barselona’dan 5.338 gerçek bina, çevrede 10.218 bina daha. Overture Maps, © OpenStreetMap katkıcıları, Microsoft, IGN España; ODbL 1.0 (`kaynak/lisans/harita-verisi.txt`, `tools/harita/`).
- Ses: piyano Salamander (Alexander Holm), çello ve arp tonejs-instruments; CC BY 3.0. Anlatıcı sesleri yapaydır: erkek Trendyol-TTS (MIT, VoxCPM2 tabanlı), kadın EMA Lightning (Apache 2.0). Ayrıntı: `kaynak/lisans/ses-kaynaklari.txt`.
- Nöron: Allen Institute, hücre 508378649. Lisansı **ticari olmayan kullanım** koşulludur (`kaynak/lisans`).
- Beyin yüzeyi: FreeSurfer fsaverage5.
- Dil modeli: Genesis Tiny Decoder, 5.338 parametre, 326 kurgu cümle.
- Bütçe verisi gerçektir (Altındağ Belediyesi 2025 Faaliyet Raporu, s. 59). Talep, başvuru, önyargı ve onay kayıtları kurgudur.

## Telif
© 2026 Mustafa Raşit Şahin. Bu depoda açık kaynak lisansı yoktur; kod ve içeriğin yeniden kullanımı için izin gerekir. Yukarıdaki üçüncü taraf verileri, sesleri ve yazı tipleri kendi lisanslarına bağlıdır (`kaynak/lisans/`).
