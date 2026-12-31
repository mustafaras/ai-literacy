# Achtzehn fertige Aufgaben

Passen Sie Dateinamen und Grenzen an Ihre Arbeit an. Probieren Sie zuerst an einer Kopie; prüfen Sie die Regeln Ihrer Einrichtung, bevor Sie personenbezogene Daten eingeben.

## Desktop-App

### 1. Unordentlicher Ordner

```text
Dateien nach Thema benennen. Erst Tabelle zeigen; nach Freigabe kopieren, nichts löschen.
```

**Kontrolle:** vorher und nachher gleich viele Dateien?

### 2. Sitzungsvorbereitung

```text
Lies fünf Berichte. Eine Seite: Tagesordnung, offene Punkte, Lücken; je Zeile Dokument und Seite.
```

**Kontrolle:** drei Seitenzahlen nachschlagen

### 3. Zwölf Monate, eine Tabelle

```text
Führe die Monatsdateien zusammen. Abweichende Spaltennamen nicht übergehen, sondern auflisten.
```

**Kontrolle:** stimmt die Summe der Zeilen?

### 4. Folien aus einem Bericht

```text
Entwirf acht Folien aus diesem Bericht. Nichts hinzufügen, was nicht darin steht.
```

**Kontrolle:** nach der Fundstelle jeder Zahl fragen

### 5. Zwei Ausschreibungen

```text
Vergleiche Punkt für Punkt. Geänderte Wörter markieren, nicht kommentieren.
```

**Kontrolle:** fünf Punkte selbst lesen

### 6. Morgenübersicht

```text
Zähle werktags neue Anträge. Oben das Datum.
```

**Kontrolle:** in der ersten Woche von Hand vergleichen

## IDE (VS Code)

### 1. Altes Makro

```text
Was tut @summe.bas? Zeile für Zeile erklären, Datei nicht ändern.
```

**Kontrolle:** ist die Änderung leer?

### 2. Fehlerhafte Datensätze suchen

```text
Suche in @antraege.csv leere Beträge, doppelte IDs, falsche Daten. Nicht korrigieren; mit Zeilennummer auflisten.
```

**Kontrolle:** zwei Zeilen selbst ansehen

### 3. Richtlinie vereinfachen

```text
Vereinfache @richtlinie.md. Fristen, Pflichten und Artikelnummern nicht anrühren.
```

**Kontrolle:** jede Frist in der Änderung lesen

### 4. Bekanntmachung

```text
Mach @bekanntmachung.html am Handy lesbar. Text nicht ändern.
```

**Kontrolle:** die Seite am Handy öffnen

### 5. Tests für ein Skript

```text
Schreibe drei Tests für bericht.py: leerer Betrag, doppelter Datensatz, keine offenen Anträge.
```

**Kontrolle:** Skript absichtlich stören; fällt es auf?

### 6. Versionshinweis

```text
Schreibe eine halbe Seite zu den letzten Änderungen: Was ist neu, wen betrifft es?
```

**Kontrolle:** mit der Änderung vergleichen

## Kommandozeile (PowerShell)

### 1. Fehler gruppieren

```text
Get-Content server.log -Tail 500 | claude -p 'Fehler gruppieren und zählen'
```

**Kontrolle:** stimmt die Summe der Gruppen?

### 2. Ordnerprüfung

```text
codex exec 'Fehlt in diesem Ordner ein Monatsbericht? Auflisten'
```

**Kontrolle:** standardmäßig nur lesend

### 3. Für Programme lesbar

```text
claude -p 'Zahl offener Anträge' --output-format json
```

**Kontrolle:** auch die Kosten stehen darin

### 4. Arbeit von gestern

```text
claude --resume
```

**Kontrolle:** zuerst fragen: „Wo waren wir?“

### 5. Jede halbe Stunde

```text
/loop 30m neue Dateien im Eingangsordner?
```

**Kontrolle:** endet mit der Sitzung

### 6. Deckel setzen

```text
claude -p 'Bericht prüfen' --max-turns 5 --max-budget-usd 1
```

**Kontrolle:** die Grenze beruht auf geschätzten Kosten
