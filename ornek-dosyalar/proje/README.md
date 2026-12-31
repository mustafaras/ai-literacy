# Yapay Zekâ Okuryazarlığı — V16
Bu küçük proje tamamen kurgusal eğitim verisidir; gerçek bir kurumun sistemi ya da canlı model bağlantısı değildir.

1. ZIP'i aç ve proje klasörünü VS Code'da File > Open Folder ile aç.
2. Kurumun yetkilendirdiği bir ajan varsa (Codex veya Claude Code), ona AGENTS.md / CLAUDE.md ve DURUM.md dosyalarını okuyup planı göstermesini söyle. "Kaynağı değiştirme, yalnız belirtilen çıktıları üret." Ajan açmak zorunlu değildir.
3. Python zaten kuruluysa terminalde klasörün içinde macOS/Linux için `python3 rapor.py`, Windows Python launcher için `py rapor.py` kullan. Python yoksa kurum BT desteği üzerinden kurulum talep et. Betik ağ erişimi, paket kurulumu veya API anahtarı gerektirmez.
4. Excel ile filtreyi ve toplamı bağımsız doğrula: 3 açık kayıt, 750 TL, sıra T-102, T-103, T-104. CSV çıktısını ve kontrol.json içindeki kaynak hash'ini incele.
5. Betik yalnız iki üretilmiş dosyayı tekrar çalıştırıldığında yeniler. Geçersiz veri varsa işlem durur; önceki çıktılar güncel kabul edilmemelidir.
6. İstersen yeni bir öğretim kopyasında farklı veriyle dene. Asıl girdiyi değiştirme. Git zorunlu değil; önemli sürümü ayrı kopya olarak sakla.

Örnek istem: "Talimat dosyasını ve DURUM.md'yi oku. Kaynağın yapısını incele. Önce plan, sonra izinli alana çıktı. Python betiğini açıklayarak çalıştır. Toplamı, kayıt sayısını ve ID sırasını kontrol et. Veriyi dışarı gönderme."
