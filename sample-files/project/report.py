"""Teaching example: process approved synthetic source, no network or AI API."""
from pathlib import Path
import csv, json, hashlib
from decimal import Decimal, InvalidOperation
from datetime import date

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / '01_sources' / 'requests.csv'
FIELDS = ['ID', 'Date', 'Amount', 'Status']

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def parse(source):
    rows, seen = [], set()
    with source.open(encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != FIELDS:
            raise ValueError('Expected headers: ' + ', '.join(FIELDS))
        for i, row in enumerate(reader, 2):
            if None in row or any(row.get(k) is None or not row[k].strip() for k in FIELDS):
                raise ValueError(f'Row {i}: missing or extra field')
            if row['ID'] in seen:
                raise ValueError(f'Row {i}: duplicate ID')
            seen.add(row['ID'])
            d = date.fromisoformat(row['Date'])
            amount = Decimal(row['Amount'])
            if not amount.is_finite() or amount < 0:
                raise ValueError(f'Row {i}: invalid amount')
            if row['Status'] not in ('Open', 'Closed'):
                raise ValueError(f'Row {i}: invalid status')
            rows.append((d, amount, row))
    return rows

def run():
    before = digest(SOURCE)
    rows = parse(SOURCE)
    selected = sorted((r for r in rows if r[2]['Status']=='Open'), key=lambda r:(r[0],r[2]['ID']))
    total = sum((r[1] for r in selected), Decimal(0))
    if before != digest(SOURCE):
        raise ValueError('The source changed during the run; stopped.')
    out = ROOT / '04_outputs' / 'open_requests.csv'
    audit = ROOT / '05_checks' / 'check.json'
    # Repeated execution intentionally refreshes only these generated files.
    out.parent.mkdir(exist_ok=True)
    audit.parent.mkdir(exist_ok=True)
    with out.open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(r[2] for r in selected)
    report = {'source': '01_sources/requests.csv', 'source_sha256': before,
              'source_unchanged': digest(SOURCE)==before, 'input_records':len(rows),
              'open_records':len(selected), 'total_tl':str(total),
              'id_order':[r[2]['ID'] for r in selected],
              'output_sha256':digest(out)}
    audit.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{len(selected)} records · {total} TL')

if __name__ == '__main__':
    try: run()
    except (ValueError, InvalidOperation, OSError) as exc:
        raise SystemExit(f'ERROR: {exc}. No new report was produced; do not treat the previous output as current.')
