# Genesis Learning • V7.2 • Anatomik ve hesaplamalı prolog

## Öğretim ve kaynak sınırları
- 01 / ID81: MRI-türevli FreeSurfer fsaverage5 sol pial korteks atlası (10.242 köşe, 20.480 üçgen); gerçek geometriden özgün ışıklandırılmış, sabit perspektifli 3B yüzey renderı. Canlı MRI/fMRI görüntüsü veya tek bireyin beyni değildir.
  - Nilearn fsaverage5: https://nilearn.github.io/stable/modules/description/fsaverage5.html
  - Kaynak ağ: https://raw.githubusercontent.com/nilearn/nilearn/main/nilearn/datasets/data/fsaverage5/pial_left.gii.gz
  - Fischl et al. (1999), *High-resolution intersubject averaging and a coordinate system for the cortical surface*: https://pubmed.ncbi.nlm.nih.gov/10619420/
  - FreeSurfer lisansı: https://surfer.nmr.mgh.harvard.edu/fswiki/FreeSurferSoftwareLicense — tam metni kaynak ve dağıtım dizinlerinde.
- ID81/83: Allen Institute Human all-active models, hücre 508378649, insan L3 uyarıcı nöron. SWC sayısal satırları kaynakla aynı; laboratuvar dosya yolunu içeren başlık yorumları kaldırıldı. 15.268 örnek koordinat noktası, 1 soma, 9.345 akson, 3.103 bazal ve 2.819 apikal dendrit noktası. Bunlar nöron sayısı değildir.
  - https://github.com/AllenInstitute/Human_all_active_models_EAP/blob/master/assets/morphologies/508378649.swc
  - https://github.com/AllenInstitute/Human_all_active_models_EAP
  - https://celltypes.brain-map.org/ — https://alleninstitute.org/legal/citation-policy
  - Allen Institute 2020 BSD + noncommercial koşulu korunur (allen-license.txt). Kurum içi ücret alınmayan eğitim için; ücretli yeniden dağıtım için Allen'dan yazılı izin gerekir.
  - 248 gerçek morfoloji dal çizgisi, koordinat projeksiyonunda 1 μm toleransla sadeleştirilir. Gövde/çizgi kalınlığı, renk ve animasyon görsel vurgudur; voltaj ve aksiyon potansiyeli fizyolojik ölçüm değildir. Gösterim kesitindeki distal akson kırpılır. Korteks ve nöron ayrı kaynaklar; mekânsal kayıt değildir.
- ID81: 8→12→8→3 sabit ağırlıklı, deterministik ReLU ağının gerçek ileri hesabı; eğitimli model değildir. Seçilmiş kenarlar boyunca hareket, ağırlık ve aktivasyonları anlatır. Sıfır aktivasyon sönük. 8→12→8→3 katsayılar ve tüm aktivasyonlar bağımsız NumPy oracle ile karşılaştırıldı.
- ID83: LIF öğretim hesabı 13 ms eşik olayı; 3→2→1 ANN çıktı 0,70, olasılık değil. https://neuronaldynamics.epfl.ch/online/index.html
- ID82: 2024 Fizik Nobel Ödülü John J. Hopfield ve Geoffrey E. Hinton'a verildi. Gerçek 49 düğümlü Hopfield öğretim örneği altı bozuk hücreyi altı asenkron güncellemede onarır, enerji −18,3673→−33,3061. Enerji joule değildir; her girdi için onarım garantisi yok. Hinton'ın Boltzmann makinesi bu örnekte simüle edilmez.
  - https://www.nobelprize.org/uploads/2024/11/press-physicsprize2024-2.pdf
  - https://pmc.ncbi.nlm.nih.gov/articles/PMC346238/
  - https://www.cs.utoronto.ca/~hinton/absps/cogscibm.pdf

## Tekrar üretim
`python scripts/neuro_real_assets.py` (NumPy + Pillow), `npm test`, `npm run build`, `python scripts/offline.py`. Orijinal SWC SHA-256 749f22c3ceba4501268c5d2c0a69a45348be313d29bf4591daf1adb20839a61c. Temizlenmiş SWC, atlas, render ve oracle SHA-256 değerleri ayrıca kayıtlı. Atlas ve hücre kaynak lisansları hem kaynak hem web dağıtımında bulunur.

## Kabul ölçümleri
- 92/92 otomatik test başarılı; 84 benzersiz slayt ve yaşam örneği.
- Yeni üç slayt: beş gerçek iframe çözünürlüğü, 14 ara ve üç son evre × 5 = 85 ölçüm, 0 yerleşim / KaTeX / evre anomalisi. `browser-neuro-qa.json`.
- V5 Genesis sürekli arka planlarının 7/7 SHA-256 kontrolü başarılı. Değişmeyen 81 eski slaytın bilimsel görsel ve akış kaynakları korunur.
- Gerçek cihaz GPU performansı veya izleyici öğrenme etkisi ölçülmedi. Teknik denetim kusursuzluk veya estetik beğeni garantisi değildir.
- 84 slaydın bütün son durumları ve masaüstü ara evreleri ile üç yeni slaydın beş çözünürlükteki bütün evrelerinin tam taraması: **781 ölçüm, 0 bulgu**. `browser-full-qa.json`. 420 final, 361 ara ölçüm.
- Canlı web önizlemesinde 01 ve 02 görselleri ve geçişi gözle kontrol edildi; 03 önceki önizlemede gözle incelendi. Bütün yeni evreler ayrıca gerçek DOM ölçümüyle doğrulandı.
