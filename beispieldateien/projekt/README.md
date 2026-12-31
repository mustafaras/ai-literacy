# KI-Kompetenz — V16
Dieses kleine Projekt besteht vollständig aus erfundenen Übungsdaten; es ist kein System eines echten Betriebs und hat keine Verbindung zu einem Modell.

1. ZIP entpacken und den Ordner projekt in VS Code mit File > Open Folder öffnen.
2. Falls Ihre Einrichtung einen Agenten freigegeben hat (Codex oder Claude Code), lassen Sie ihn AGENTS.md / CLAUDE.md und STAND.md lesen und den Plan zeigen. „Quelle nicht ändern, nur die genannten Ergebnisse erzeugen.“ Ein Agent ist nicht nötig.
3. Ist Python schon installiert, im Ordner unter macOS/Linux `python3 bericht.py`, mit dem Python-Launcher unter Windows `py bericht.py` ausführen. Sonst die IT um die Installation bitten. Das Skript braucht weder Netz noch Pakete noch einen API-Schlüssel.
4. Filter und Summe unabhängig in Excel prüfen: 3 offene Datensätze, 750 TL, Reihenfolge T-102, T-103, T-104. Die CSV-Ausgabe und den Hash der Quelle in pruefung.json ansehen.
5. Bei erneutem Lauf erneuert das Skript nur die zwei erzeugten Dateien. Bei ungültigen Daten hält es an; frühere Ergebnisse gelten dann nicht als aktuell.
6. Auf Wunsch in einer neuen Übungskopie andere Daten testen. Die ursprüngliche Eingabe nicht ändern. Git ist nicht nötig; wichtige Versionen als eigene Kopie aufbewahren.

Beispielanfrage: „Lies die Anweisungsdatei und STAND.md. Sieh dir den Aufbau der Quelle an. Erst der Plan, dann die Ausgabe in den erlaubten Bereich. Führe das Python-Skript aus und erkläre es. Prüfe Summe, Anzahl und Reihenfolge der IDs. Keine Daten nach außen senden.“
