# On sekiz hazır iş

Dosya adlarını ve sınırları kendi işinize göre değiştirin. Önce kopya dosyada deneyin; kişisel veri girmeden önce kurum kuralına bakın.

## Masaüstü uygulaması

### 1. Dağınık klasör

```text
Dosyaları konusuna göre adlandır. Önce tablo göster; onaydan sonra kopyala, asılları silme.
```

**Denetim:** dosya sayısı önce ve sonra aynı mı?

### 2. Toplantı hazırlığı

```text
Beş raporu oku. Gündem, açık karar ve eksik bilgi diye tek sayfa yaz; her satıra belge ve sayfa no koy.
```

**Denetim:** üç sayfa numarasını açıp bakın

### 3. On iki ay, tek tablo

```text
Aylık dosyaları birleştir. Sütun adı tutmayanı atlama, listele.
```

**Denetim:** satır sayılarının toplamı tutuyor mu?

### 4. Rapordan sunum

```text
Bu rapordan sekiz slaytlık taslak çıkar. Raporda olmayan bilgi ekleme.
```

**Denetim:** her sayının rapordaki yerini sorun

### 5. İki şartname

```text
Madde madde karşılaştır. Değişen sözcüğü işaretle, yorum yapma.
```

**Denetim:** beş maddeyi kendiniz okuyun

### 6. Sabah özeti

```text
Her iş günü yeni talepleri say. En başa tarihi yaz.
```

**Denetim:** ilk hafta elle karşılaştırın

## IDE (VS Code)

### 1. Eski makro

```text
@toplam.bas ne yapıyor? Satır satır anlat, dosyayı değiştirme.
```

**Denetim:** fark boş mu?

### 2. Bozuk kayıt avı

```text
@talepler.csv içinde boş tutar, yinelenen ID ve bozuk tarih ara. Düzeltme; satır numarasıyla listele.
```

**Denetim:** iki satırı açıp bakın

### 3. Yönerge sadeleştirme

```text
@yonerge.md dilini sadeleştir. Süreye, yükümlülüğe ve madde numarasına dokunma.
```

**Denetim:** farktaki her süreyi okuyun

### 4. Duyuru sayfası

```text
@duyuru.html sayfasını telefonda okunur yap. Metni değiştirme.
```

**Denetim:** sayfayı telefonda açın

### 5. Betiğe sınama

```text
rapor.py için üç sınama yaz: boş tutar, yinelenen kayıt, hiç açık talep yok.
```

**Denetim:** betiği bilerek bozun; yakalıyor mu?

### 6. Sürüm notu

```text
Son değişikliklerden yarım sayfalık not yaz: ne değişti, kimi etkiler?
```

**Denetim:** farkla karşılaştırın

## Komut satırı (PowerShell)

### 1. Hataları grupla

```text
Get-Content sunucu.log -Tail 500 | claude -p 'Hataları grupla, sayılarını yaz'
```

**Denetim:** grupların toplamı tutuyor mu?

### 2. Klasör denetimi

```text
codex exec 'Bu klasörde eksik ay raporu var mı? Listele'
```

**Denetim:** varsayılanı salt okunur

### 3. Program okusun

```text
claude -p 'Açık talep sayısı' --output-format json
```

**Denetim:** bedel de çıktıda yazar

### 4. Dünkü iş

```text
claude --resume
```

**Denetim:** önce “nerede kalmıştık?” deyin

### 5. Yarım saatte bir

```text
/loop 30m gelen klasöründe yeni dosya var mı?
```

**Denetim:** oturum kapanınca durur

### 6. Tavan koy

```text
claude -p 'Raporu denetle' --max-turns 5 --max-budget-usd 1
```

**Denetim:** sınır tahmini bedele göre işler
