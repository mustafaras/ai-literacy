"""Unterrichtsbeispiel: verarbeitet eine freigegebene synthetische Quelle, ohne Netz und ohne KI-API."""
from pathlib import Path
import csv, json, hashlib
from decimal import Decimal, InvalidOperation
from datetime import date

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / '01_quellen' / 'antraege.csv'
FIELDS = ['ID', 'Datum', 'Betrag', 'Status']

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def parse(source):
    rows, seen = [], set()
    with source.open(encoding='utf-8-sig', newline='') as f:
        reader = csv.DictReader(f)
        if reader.fieldnames != FIELDS:
            raise ValueError('Erwartete Überschriften: ' + ', '.join(FIELDS))
        for i, row in enumerate(reader, 2):
            if None in row or any(row.get(k) is None or not row[k].strip() for k in FIELDS):
                raise ValueError(f'Zeile {i}: Feld fehlt oder ist zu viel')
            if row['ID'] in seen:
                raise ValueError(f'Zeile {i}: doppelte ID')
            seen.add(row['ID'])
            d = date.fromisoformat(row['Datum'])
            amount = Decimal(row['Betrag'])
            if not amount.is_finite() or amount < 0:
                raise ValueError(f'Zeile {i}: ungültiger Betrag')
            if row['Status'] not in ('Offen', 'Geschlossen'):
                raise ValueError(f'Zeile {i}: ungültiger Status')
            rows.append((d, amount, row))
    return rows

def run():
    before = digest(SOURCE)
    rows = parse(SOURCE)
    selected = sorted((r for r in rows if r[2]['Status']=='Offen'), key=lambda r:(r[0],r[2]['ID']))
    total = sum((r[1] for r in selected), Decimal(0))
    if before != digest(SOURCE):
        raise ValueError('Die Quelle änderte sich während des Laufs; angehalten.')
    out = ROOT / '04_ergebnisse' / 'offene_antraege.csv'
    audit = ROOT / '05_pruefung' / 'pruefung.json'
    # Ein erneuter Lauf erneuert absichtlich nur diese erzeugten Dateien.
    out.parent.mkdir(exist_ok=True)
    audit.parent.mkdir(exist_ok=True)
    with out.open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.DictWriter(f, fieldnames=FIELDS)
        writer.writeheader()
        writer.writerows(r[2] for r in selected)
    report = {'quelle': '01_quellen/antraege.csv', 'quelle_sha256': before,
              'quelle_unveraendert': digest(SOURCE)==before, 'eingabe_datensaetze':len(rows),
              'offene_datensaetze':len(selected), 'summe_tl':str(total),
              'id_reihenfolge':[r[2]['ID'] for r in selected],
              'ergebnis_sha256':digest(out)}
    audit.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'{len(selected)} Datensätze · {total} TL')

if __name__ == '__main__':
    try: run()
    except (ValueError, InvalidOperation, OSError) as exc:
        raise SystemExit(f'FEHLER: {exc}. Es wurde kein neuer Bericht erzeugt; das vorige Ergebnis nicht für aktuell halten.')
