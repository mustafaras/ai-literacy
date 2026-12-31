"""Teaching example: process approved synthetic source, no network or AI API."""
from pathlib import Path
import csv, json, hashlib
from decimal import Decimal, InvalidOperation
from datetime import date

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / '01_kaynaklar' / 'talepler.csv'
FIELDS = ['ID', 'Tarih', 'Tutar', 'Durum']

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def parse(source):
    rows, seen = [], set()
    with source.open(encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != FIELDS:
            raise ValueError('Beklenen başlıklar: ' + ', '.join(FIELDS))
        for i, row in enumerate(reader, 2):
            if None in row or any(row.get(k) is None or not row[k].strip() for k in FIELDS):
                raise ValueError(f'Satır {i}: eksik veya fazla alan')
            if row['ID'] in seen:
                raise ValueError(f'Satır {i}: tekrarlanan ID')
            seen.add(row['ID'])
            d = date.fromisoformat(row['Tarih'])
            amount = Decimal(row['Tutar'])
            if not amount.is_finite() or amount < 0:
                raise ValueError(f'Satır {i}: geçersiz tutar')
            if row['Durum'] not in ('Açık', 'Kapalı'):
                raise ValueError(f'Satır {i}: geçersiz durum')
            rows.append((d, amount, row))
    return rows

def run():
    before = digest(SOURCE)
    rows = parse(SOURCE)
    selected = sorted((r for r in rows if r[2]['Durum']=='Açık'), key=lambda r:(r[0],r[2]['ID']))
    total = sum((r[1] for r in selected), Decimal(0))
    if before != digest(SOURCE):
        raise ValueError('İşlem sırasında kaynak değişti; durduruldu.')
    out = ROOT / '04_ciktilar' / 'acik_talepler.csv'
    audit = ROOT / '05_denetim' / 'kontrol.json'
    # Repeated execution intentionally refreshes only these generated files.
    out.parent.mkdir(exist_ok=True)
    audit.parent.mkdir(exist_ok=True)
    with out.open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(r[2] for r in selected)
    report = {'kaynak': '01_kaynaklar/talepler.csv', 'kaynak_sha256': before,
              'kaynak_korundu': digest(SOURCE)==before, 'girdi_kayit':len(rows),
              'acik_kayit':len(selected), 'toplam_tl':str(total),
              'id_sirasi':[r[2]['ID'] for r in selected],
              'cikti_sha256':digest(out)}
    audit.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{len(selected)} kayıt · {total} TL')

if __name__ == '__main__':
    try: run()
    except (ValueError, InvalidOperation, OSError) as exc:
        raise SystemExit(f'HATA: {exc}. Yeni başarı raporu üretilmedi; önceki çıktıyı güncel sanmayın.')
