# Leitfaden

## Ablauf
Jede Szene folgt derselben Reihenfolge:

1. **Frage.** Sie steht einige Sekunden auf dem Bildschirm; währenddessen zeichnen die Steine live die Gleichung des Abschnitts. Mit `→` geht es ohne Warten weiter.
2. **Szene.** Jedes `→` geht einen Schritt weiter. Szenen mit Formel zeigen unten die Formel, die eingesetzten Zahlen und die Symbole.
3. **Hintergrundseite.** Aufeinander aufbauende Ausdrücke, ein Alltagsbeispiel, die Grenzen der Darstellung und die Quelle. `B` überspringt diese Seiten in der ganzen Präsentation.

Am Ende der letzten Szene öffnet `→` den Fragenbildschirm; das Bild bleibt in Bewegung, während Sie mit dem Publikum sprechen.

Jeder neue Abschnitt beginnt mit einem Titelbild über den ganzen Bildschirm. Es wartet, bis Sie weitergehen.

## Vorbereitung
1. Laden Sie `Genesis_V9_Sunum_offline.html` von der [Release-Seite](https://github.com/mustafaras/ai-literacy/releases) und kopieren Sie die Datei auf den Rechner, von dem aus Sie präsentieren.
2. Öffnen Sie die Datei in Chrome oder Edge und drücken Sie `F` für Vollbild.
3. Probieren Sie vorab einige Szenen mit diesem Rechner und Projektor aus. Läuft es langsam, hängen Sie `?az-hareket` (weniger Bewegung) an die Adresse; öffnet sich 3D gar nicht, `?2d`.
4. Verteilen Sie den Ordner `beispieldateien` an die Teilnehmenden.
5. Für eine kurze Präsentation schalten Sie die Hintergrundseiten mit `B` aus. Ihre Wahl bleibt gespeichert.

## Tasten
| Taste | Funktion |
|---|---|
| → oder Leertaste | Nächster Schritt |
| ← | Vorheriger Schritt |
| Bild ab / Bild auf | Nächste / vorherige Szene |
| Pos1 / Ende | Erste / letzte Szene |
| B | Hintergrundseiten zeigen oder überspringen |
| N oder eine Ziffer | Szenensuche: per Nummer oder Wort zur Szene, Weg wählen |
| G | Pausen- und Fragenbildschirm: Die Steine zeichnen nacheinander die sieben Gleichungen. Dieselbe Taste, Esc oder die Pfeile schließen ihn |
| T | Farbschema: Hell → Dunkel → Smaragd |
| F | Vollbild |
| P | Anhalten, fortsetzen: Szene, Musik und Countdown stehen gemeinsam. Die Taste ❚❚ unten tut dasselbe |
| W | Referentenansicht: zweites Fenster mit Notizen, nächster Szene und Restzeit |
| O | Automatischer Ablauf |
| S | Erzähler, spricht den Kurs (nur in der türkischen Fassung) |
| M | Leise Hintergrundmusik und Übergangseffekte. Die Musik entsteht live und ist keine Schleife |

**Zu einer bestimmten Szene:** Drücken Sie `N` oder tippen Sie einfach die Szenennummer, dann Enter. Auch Wörter gehen, etwa „Fehlalarm“. Ein Klick auf den Zähler oder die Fortschrittslinie geht ebenfalls. Per Adresse: `#48-1` ist der erste Schritt von Szene 48.

**Farbschema:** Es lässt sich auch unten rechts wählen und bleibt gespeichert. Um mit einem bestimmten Schema zu öffnen, hängen Sie `?tema=acik` (hell), `?tema=koyu` (dunkel) oder `?tema=forge` (Smaragd) an. In hellen Räumen nehmen Sie das helle Schema.

## Fragen ans Publikum, Höhepunkte und die Karte
- Einmal je Abschnitt hält die Szene an und stellt eine Frage mit drei Antworten (Szenen 8, 33, 48, 83, 92, 116, 159). `→` zeigt die Antwort, `←` schließt die Frage.
- In den Szenen 1, 33, 48, 52 und 164 treten Nebentexte einige Sekunden zurück, die Kamera kommt näher, die Musik hebt sich. Schweigen Sie dort auch.
- Die Karte „Drei Gewohnheiten“ liegt in `kart/de/kart.pdf` (A5). Der QR-Code auf dem letzten Bildschirm „Ihre Fragen“ öffnet Karte und Kursdateien am Handy.

## Sprache
Die Schaltflächen **TR · EN · DE** oben rechts wechseln die Sprache; die Seite öffnet sich wieder bei derselben Szene, und Ihre Wahl bleibt gespeichert. Um in einer bestimmten Sprache zu öffnen, hängen Sie `?dil=de`, `?dil=en` oder `?dil=tr` an die Adresse. Mehrere Angaben verbinden Sie mit `&`: `?dil=de&tema=koyu`.

- Das kleine Beispielmodell wurde mit türkischen Sätzen trainiert. In den anderen Sprachen erscheinen seine Wörter übersetzt; die Zahlen sind dieselben.
- Die Beispieldateien gibt es in drei Sprachen: `ornek-dosyalar`, `sample-files`, `beispieldateien`. Datensätze und Summen sind gleich.

## Auf dem Handy
- **Quer gehalten ist es am besten:** Sie sehen dieselbe Anordnung wie am Rechner.
- **Hochkant** steht das Objekt oben und der Text unten; der Text lässt sich nach unten schieben.
- Wischen nach links oder rechts geht einen Schritt vor oder zurück. Die Pfeile unten tun dasselbe.
- Die drei farbigen Punkte unten rechts wechseln das Farbschema.

<!-- otomatik: node tools/belge.mjs yazar, elle değiştirmeyin -->
## Abschnitte
| Abschnitt | Szenen |
|---|---|
| Grundlagen | 1–14 |
| Lernen | 15–38 |
| Sprachmodell | 39–69 |
| Risiken | 70–86 |
| Modellwahl | 87–101 |
| Werkzeuge führen | 102–142 |
| Im Betrieb | 143–164 |

## Fertige Wege
164 Szenen sind für eine Sitzung zu viel.

- **Für alle, 45 Minuten** (Hintergrundseiten aus): 1, 3, 4, 7, 14, 39, 42, 48, 55, 70, 75, 80, 81, 83, 86, 90, 144, 145, 149, 159, 162, 164.
- **Für Führungskräfte, 40 Minuten** (Hintergrundseiten aus): 1, 14, 70, 72, 73, 76, 77, 82, 83, 90, 92, 98, 100, 158, 159, 160, 161, 164.
- **Werkzeugkurs, 60 Minuten:** 1, 87, 90, 91, 94, 164 und 102–139.
- **Wissenschaftskurs, 90 Minuten** (Hintergrundseiten an): 1, 7, 8, 9, 16, 17, 18, 19, 25, 26, 32, 33, 34, 35, 36, 43, 44, 48, 51, 54, 55, 57, 64, 67, 73, 76, 84, 89, 157, 158, 160, 164.
- **Ganzer Kurs, 7 Sitzungen:** ein Abschnitt je Sitzung.

Einen Weg wählen Sie in der Präsentation mit `N` oder mit `?yol=herkes` (alle), `?yol=yonetici` (Führungskräfte), `?yol=arac` (Werkzeuge) oder `?yol=bilim` (Wissenschaft) am Ende der Adresse; die Pfeiltasten besuchen dann nur diese Szenen.

Die Zeiten sind Schätzungen; passen Sie sie nach dem ersten Kurs an Ihr Tempo an.

Die Werkzeugbildschirme sind nicht live: Sie brauchen weder Internet noch Konto noch Installation. Jeder Tastendruck spielt einen Schritt, die Zurück-Taste spult zurück.

## Alle Szenen
### Grundlagen
| Nr. | Szene | Beantwortete Frage |
|---|---|---|
| 1 | Für Einsteiger · KI-Kompetenz | — |
| 2 | Achtzig Jahre, neun Stationen | Wann entstand diese Idee? |
| 3 | Vier Namen, ineinander verschachtelt | Meinen all diese Namen dasselbe? |
| 4 | Regel oder Lernen? | Woher weiß die Maschine, was zu tun ist? |
| 5 | Das erste Programm, das sprach, ohne zu verstehen | Lässt sich nur mit Regeln sprechen? |
| 6 | Wann sagt ein Neuron „Ja“? | Was war das Vorbild lernender Maschinen? |
| 7 | Das künstliche Neuron | Wie kam die Zelle aufs Papier? |
| 8 | Eine Linie reicht nicht | Löst ein Neuron jede Aufgabe? |
| 9 | Ohne Kurve ist ein Netz nur eine Schicht | Warum hilft es, Schichten zu stapeln? |
| 10 | Wenn Neuronen ein Netz werden | Und wenn sich viele Neuronen verbinden? |
| 11 | Ein Bild ist eine Zahlentabelle | Wie kommt ein Bild ins Netz? |
| 12 | Ein kleines Fenster sucht Kanten | Wie findet man in so vielen Zahlen eine Kante? |
| 13 | Die Idee, die zum Nobelpreis führte | Kann ein Netz eine Form ergänzen? |
| 14 | Was ist ein Modell? | Was genau ist nun ein Modell? |

### Lernen
| Nr. | Szene | Beantwortete Frage |
|---|---|---|
| 15 | Ein Fehler, eine Korrektur | Wie wird eine einzelne Zahl korrigiert? |
| 16 | Lernen heißt bergab gehen | In welche Richtung bei zwei Einstellungen? |
| 17 | Wie groß soll der Schritt sein? | Kommen wir schneller bergab? |
| 18 | Schwung holen im engen Tal | Was tun im langen, engen Tal? |
| 19 | Der Fehler läuft rückwärts | Wie findet man unter Tausenden Gewichten das schuldige? |
| 20 | Wir haben wirklich ein Modell trainiert | Was, wenn wir das Hunderte Male tun? |
| 21 | Größer oder belesener? | Reicht Größe, um besser zu werden? |
| 22 | Wie viele Rechenschritte kostet ein Training? | Was kostet so viel Lernen? |
| 23 | Zeigen Sie die Prüfung nicht vorher | Wie prüft man das Gelernte? |
| 24 | Auswendig gelernt ist nicht gelernt | Ist volle Punktzahl im Training gut? |
| 25 | Zwischen zu einfach und zu komplex | Wie komplex muss ein Modell sein? |
| 26 | Eine Belohnung für Einfachheit | Lässt sich Auswendiglernen von vornherein verhindern? |
| 27 | Gruppieren, ohne dass es jemand sagt | Was lernt man ohne richtige Antworten? |
| 28 | Lernen durch Belohnung | Lässt sich nur mit Belohnung lehren? |
| 29 | Entscheidung in zwei Fragen | Gibt es ein Verfahren, das seine Entscheidung zeigt? |
| 30 | Gleiche Kennzahlen, vier Geschichten | Kann man Kennzahlen trauen? |
| 31 | Wie viele Beispiele genügen? | Wann kann man dem Mittelwert trauen? |
| 32 | Mit Belegen ändert sich die Überzeugung | Wie sicher sind wir bei wenig Daten? |
| 33 | Zu 90 % richtig, doch die meisten Alarme sind falsch | Was heißt 90 % Güte wirklich? |
| 34 | Jeder Treffer hat seinen Fehlalarm | Was gewinnt und verliert man mit der Schwelle? |
| 35 | Unsicherheit ist messbar | Hat Unsicherheit eine Einheit? |
| 36 | Wie verschieden sind zwei Verteilungen? | Wie misst man den Abstand von Schätzung und Wahrheit? |
| 37 | Vom allgemeinen Modell zum Modell für die Arbeit | Wie passt ein allgemeines Modell zu unserer Arbeit? |
| 38 | Anpassen, ohne das ganze Modell zu ändern | Muss man zum Anpassen alles ändern? |

### Sprachmodell
| Nr. | Szene | Beantwortete Frage |
|---|---|---|
| 39 | Text wird in Teile zerlegt | Wie sieht ein Modell einen Satz? |
| 40 | Buchstaben werden zuerst zu Bytes | Wie speichert die Maschine Buchstaben? |
| 41 | Wenige Wörter sind der halbe Text | Kommt jedes Wort gleich oft vor? |
| 42 | Wenn man nur das letzte Wort beachtet | Findet man das nächste Wort durch Zählen? |
| 43 | Jedes Wort hat eine Adresse | Kann Bedeutung eine Zahl sein? |
| 44 | Nähe ist der Winkel dazwischen | Wie misst man die Nähe zweier Bedeutungen? |
| 45 | Auch die Position hat eine Signatur | Woher kennt es die Reihenfolge? |
| 46 | Die Signatur verrät auch den Abstand | Verraten Signaturen den Abstand zweier Wörter? |
| 47 | Matrixmultiplikation: Wie entsteht eine Zelle? | Wie wirken diese Zahlen aufeinander? |
| 48 | Aufmerksamkeit: Auf wen hören? | Auf welches Wort soll ein Wort schauen? |
| 49 | Vier Blicke auf denselben Satz | Reicht ein einziger Blick? |
| 50 | Warum ist langer Text teuer? | Was kostet es, wenn alle auf alle schauen? |
| 51 | Transformer-Block: Hauptstraße und zwei Abzweige | Wohin geht die Information danach? |
| 52 | Öffnen wir die Blackbox | Können wir alle Teile zusammen sehen? |
| 53 | Der Rohwert hinter der Entscheidung | Aus welchen Zahlen entsteht die Entscheidung? |
| 54 | Wie wird aus Punkten ein Anteil? | Wie wird aus Rohwerten Prozent? |
| 55 | Das Wahrscheinlichste oder das Gezogene? | Gewinnt immer der höchste Wert? |
| 56 | Schwache Kandidaten vom Tisch nehmen | Wie sortiert man Unsinn aus? |
| 57 | Zwischen wie vielen Optionen schwankte das Modell? | Wie unentschlossen ist das Modell wirklich? |
| 58 | Ein Satz, Stück für Stück | Wie wird aus einem Wort ein Satz? |
| 59 | Fünf Antworten, eine Abstimmung | Hilft es, fünfmal zu fragen? |
| 60 | Ein Wort, zwei Wege | Wie stark ändert der Kontext ein Wort? |
| 61 | Die Blackbox im Experiment prüfen | Wie belegt man den Grund der Entscheidung? |
| 62 | Rechnen Sie nichts doppelt | Warum sind lange Antworten teurer? |
| 63 | Nicht alle, nur die zwei nötigen Experten | Arbeitet bei jeder Frage das ganze Modell? |
| 64 | Zahlen durch Runden verkleinern | Passt ein großes Modell auf ein kleines Gerät? |
| 65 | Erst das Dokument finden, dann antworten | Wie nutzt das Modell unser Dokument? |
| 66 | Auch ein Bild wird zu Zahlen | Kann dieselbe Maschine Bilder lesen? |
| 67 | Ein Bild absichtlich zerstören | Warum zerstören, um Erzeugen zu lernen? |
| 68 | Vom Rauschen zum Bild | Und wie entsteht das Bild? |
| 69 | Der Schreibtisch des Modells | Wie viel behält es in einer Sitzung? |

### Risiken
| Nr. | Szene | Beantwortete Frage |
|---|---|---|
| 70 | Flüssig, aber falsch | Ist eine flüssige Antwort richtig? |
| 71 | Kleine Fehler wachsen bei langer Arbeit | Was macht ein kleiner Fehler bei langer Arbeit? |
| 72 | Eine sichere Stimme ist keine richtige | Glauben, weil es sicher klingt? |
| 73 | 75 % richtig, aber bei wie vielen Versuchen? | Gibt gleicher Prozentsatz gleiches Vertrauen? |
| 74 | Die verlorene Seite im langen Dokument | Liest es das lange Dokument ganz? |
| 75 | Gleiche Zahl, zwei Eindrücke | Kann eine richtige Zahl täuschen? |
| 76 | Die Summe stimmt, der Schluss ist verkehrt | Kann eine Summe in die Irre führen? |
| 77 | Unrecht in den Daten geht in die Antwort über | Wohin geht das Unrecht der Vergangenheit? |
| 78 | Die Kopie der Kopie | Was, wenn man mit künstlichen Daten trainiert? |
| 79 | Wie der Wind weht | Sagt es uns, was wir hören wollen? |
| 80 | Der Befehl im Dokument | Kann ein Dokument ihm Befehle geben? |
| 81 | Eine vertraute Stimme ist kein Beweis | Ist die vertraute Stimme wirklich echt? |
| 82 | Geben Sie unnötige Daten gar nicht erst heraus | Welche Angaben soll ich ihm geben? |
| 83 | Drei Angaben, eine Person | Verbirgt das Löschen des Namens die Person? |
| 84 | Eine Zahl ein wenig verwischen | Zahl veröffentlichen und Person schützen? |
| 85 | Jede Antwort braucht Strom | Kostet eine Antwort die Umwelt etwas? |
| 86 | Schöner Bericht, falsche Summe | Worauf sollen wir uns also verlassen? |

### Modellwahl
| Nr. | Szene | Beantwortete Frage |
|---|---|---|
| 87 | Wenn das Modell der Motor ist, wo ist das Auto? | Nutze ich ein Modell oder ein Werkzeug? |
| 88 | Vierundsechzig Hände zugleich | Wie ist so viel Rechnen sofort fertig? |
| 89 | Warum sind tausend Prozessoren nicht tausendmal schneller? | Sind mehr Prozessoren immer schneller? |
| 90 | Erst die Aufgabe wägen, dann das Modell wählen | Wo beginnt die Wahl des Modells? |
| 91 | Drei getrennte Regler | Welche Einstellungen habe ich? |
| 92 | Gleiche Aufgabe, 80-facher Unterschied | Wie stark schwankt der Preis einer Aufgabe? |
| 93 | Erst günstig, bei Bedarf teuer | Geht günstig und gut zugleich? |
| 94 | Große Arbeit teilen, jedes Teil dem Richtigen geben | Lässt sich eine Aufgabe auf Modelle verteilen? |
| 95 | Wie liest man eine Rangliste? | Was sagt mir die Rangliste? |
| 96 | Gibt es Besseres zum selben Preis? | Wie lese ich Preis und Punkte zusammen? |
| 97 | Neue Version, alte Prüfung | Ist die neue Version auch bei uns besser? |
| 98 | Von 9 auf 11. Kann das Zufall sein? | Ist der Zuwachs echt oder Zufall? |
| 99 | Was heißt „herunterladbares Modell“? | Läuft ein Modell auf meinem Rechner? |
| 100 | Wohin gehen meine Daten? | Wohin geht, was ich schreibe? |
| 101 | Welches Werkzeug für welche Arbeit? | Also: Welches wofür? |

### Werkzeuge führen
| Nr. | Szene | Beantwortete Frage |
|---|---|---|
| 102 | Vier Türen, ein Modell | Wo erreiche ich ein Modell? |
| 103 | Chat oder Projekt? | Für jede Aufgabe ein neuer Chat? |
| 104 | Drei Entscheidungen vor dem Start der Desktop-App | Was entscheide ich beim Einrichten? |
| 105 | Stoppt die Arbeit, wenn der Deckel zuklappt? | Läuft es weiter, wenn ich zuklappe? |
| 106 | Zwei Aufgaben, zwei Sitzungen | Kann ich zwei Aufgaben zugleich laufen lassen? |
| 107 | Eine Zusammenfassung, bevor Sie kommen | Kann die Arbeit vor mir beginnen? |
| 108 | Der Bildschirm ist das letzte Mittel | Kann der Agent meinen Bildschirm bedienen? |
| 109 | Ein Ordner, das Gedächtnis einer Aufgabe | Wie findet der Agent meine Dateien? |
| 110 | „Sei vorsichtig“ ist keine Regel | Wie erkläre ich ihm meine Regeln? |
| 111 | Auf demselben Bildschirm wie Ihre Dateien | Kann ich Dokument und Agent zugleich sehen? |
| 112 | Erst den Plan lesen, dann „los“ sagen | Kann ich vorher sehen, was es tut? |
| 113 | Statt „schau mal da“ die Zeile zeigen | Wie zeige ich genau, was ich meine? |
| 114 | Beschreiben Sie den Fehler nicht, zeigen Sie ihn | Wie erkläre ich ihm den Fehler? |
| 115 | Das alte Makro, das niemand anrührt | Wie übernehme ich ein altes Makro heil? |
| 116 | Lesen Sie beide Zeilen vor dem Annehmen | Wie prüfe ich, was es geändert hat? |
| 117 | Korrekturen direkt an die Zeile schreiben | Wie gebe ich mehrere Korrekturen weiter? |
| 118 | Gleiche Arbeit, vier Freiheitsgrade | Wie viel Freiheit gebe ich ihm? |
| 119 | Auch Rückgängig hat Grenzen | Kann ich zurück, wenn es schiefgeht? |
| 120 | Die erste Sitzung in der Kommandozeile | Wie öffnet man die Kommandozeile? |
| 121 | Sechs Befehle genügen meistens | Welche Befehle muss ich kennen? |
| 122 | Sechs Kürzel, die den Fluss erhalten | Wie greife ich während der Arbeit ein? |
| 123 | Vom Bildschirmfoto zur Tabelle | Was, wenn ich nur ein Bildschirmfoto habe? |
| 124 | Zusammenfassen ist nicht Leeren | Was tun, wenn die Sitzung voll ist? |
| 125 | Bei welchem Befehl sagen Sie „Ja“? | Welche Erlaubnis verdient ein „Ja“? |
| 126 | Einmal einrichten, jeden Monat ausführen | Wie richte ich Monatliches ein? |
| 127 | Eine geschriebene Regel ist kein Schloss | Hält meine Regel es wirklich auf? |
| 128 | Keine Bitte, ein Schloss: der Hook | Wie verhindere ich, dass es die Regel vergisst? |
| 129 | Der Modus, der nicht fragt | Kann es ohne Aufsicht laufen? |
| 130 | Vierzig Dateien, eine Zeile | Wie erledige ich vierzig Dateien auf einmal? |
| 131 | Beim dritten Erklären: aufschreiben | Muss ich immer dasselbe erklären? |
| 132 | Vier Wörter, vier Aufgaben | Werkzeug, Skill, Agent: Was ist der Unterschied? |
| 133 | Das Modell tut es nicht, es füllt ein Formular aus | Wie nutzt ein Modell ein Werkzeug? |
| 134 | Versuchen, prüfen, korrigieren | Was, wenn der erste Versuch scheitert? |
| 135 | Wann lohnt es sich, Arbeit zu teilen? | Lässt sich große Arbeit auf Helfer verteilen? |
| 136 | Vier Fragen, wenn es hakt | Wo schaue ich nach, wenn es hakt? |
| 137 | „Erledigt“ ist kein Beweis | Soll ich „erledigt“ glauben? |
| 138 | Einer schreibt, der andere prüft | Wie nutze ich zwei Werkzeuge zusammen? |
| 139 | Der Chat endet, die Arbeit bleibt | Was bleibt, wenn die Sitzung endet? |
| 140 | Sechs fertige Aufgaben für die Desktop-App | Womit fange ich morgen am Desktop an? |
| 141 | Sechs fertige Aufgaben für die IDE | Ich programmiere nicht; nützt mir eine IDE? |
| 142 | Sechs fertige Aufgaben für die Kommandozeile | Was probiere ich zuerst in der Kommandozeile? |

### Im Betrieb
| Nr. | Szene | Beantwortete Frage |
|---|---|---|
| 143 | Fünf Teams, ähnliche Arbeit | Wem nützt das im Betrieb? |
| 144 | Eine gute Anfrage steht auf vier Beinen | Wie schreibt man eine gute Anfrage? |
| 145 | Offene Anträge: filtern und prüfen | Erste Aufgabe: Wie hoch sind die offenen Anträge? |
| 146 | Wo sind die 270 Lira geblieben? | Warum passen die zwei Listen nicht? |
| 147 | Welche von sechzig Zahlungen ansehen? | Welche Zahlung sehe ich zuerst an? |
| 148 | Bereinigen ist nicht Löschen | Wie repariere ich eine Tabelle ohne Löschen? |
| 149 | Auf welcher Seite steht die Antwort? | Kann es auch die Fundstelle zeigen? |
| 150 | Ein Wort ändert die Frist | Was änderte sich zwischen zwei Fassungen? |
| 151 | Aus einem Satz drei machen | Verstehen Leser dieses Schreiben? |
| 152 | Entwurf vom Modell, Unterschrift von Ihnen | Kann ich ihm Amtsschreiben überlassen? |
| 153 | Die Nachricht auf den richtigen Tisch | Soll es Nachrichten selbst weiterleiten? |
| 154 | Ein Vermerk aus echten Daten | Was kann ich aus einem echten Haushalt lesen? |
| 155 | Wie viele Anträge kommen nächsten Monat? | Kann ich den nächsten Monat vorhersehen? |
| 156 | Gleiche Halte, ein Drittel des Wegs | Geht es zu denselben Halten kürzer? |
| 157 | Warum explodiert die Schlange plötzlich? | Warum verstopft ein Schalter plötzlich? |
| 158 | Die Kosten bestimmen die Schwelle | Wer setzt die Alarmschwelle und wonach? |
| 159 | Rechnen Sie die Prüfung mit ein | Habe ich wirklich Zeit gespart? |
| 160 | Welche Arbeit einzeln prüfen? | Muss ich jede Ausgabe lesen? |
| 161 | Sechs Stationen von der Anfrage zur Freigabe | Wie laufen alle Schritte zusammen? |
| 162 | Eine Aufgabe in zehn Minuten lösen | Können Sie es jetzt selbst? |
| 163 | Die Sternkarte des Kurses | Welchen Weg sind wir heute gegangen? |
| 164 | Die Entscheidung bleibt bei Ihnen | Wer hat das letzte Wort? |

## Abkürzungen
| Kurz | Ausgeschrieben | Bedeutung |
|---|---|---|
| AI | Artificial Intelligence | künstliche Intelligenz (KI) |
| API | Application Programming Interface | Schnittstelle, über die Programme das Modell nutzen |
| CLI | Command-Line Interface | Kommandozeile |
| CSV | Comma-Separated Values | einfache, durch Kommas getrennte Tabelle |
| FFN | Feed-Forward Network | vorwärtsgerichtete Schicht |
| FTC | Federal Trade Commission | US-Verbraucherschutzbehörde |
| GB | gigabayt | Gigabyte, rund eine Milliarde Byte |
| GELU | Gaussian Error Linear Unit | Aktivierungskurve mit weicher Ecke |
| GPT | Generative Pre-trained Transformer | vortrainierter Transformer, der Text erzeugt |
| ID | identity | Kennnummer |
| IDE | Integrated Development Environment | Programm, das Dateien, Code und Agent zusammen zeigt |
| IEA | International Energy Agency | Internationale Energieagentur |
| JSON | JavaScript Object Notation | einfaches Datenformat für Programme |
| KL | Kullback–Leibler | Maß für den Unterschied zweier Verteilungen |
| KVKK | Kişisel Verilerin Korunması Kanunu | türkisches Datenschutzgesetz und die zuständige Behörde |
| LoRA | Low-Rank Adaptation | Anpassung mit zwei schmalen Tabellen |
| MCP | Model Context Protocol | gemeinsame Regel, die Modelle mit Werkzeugen verbindet |
| NIST | National Institute of Standards and Technology | US-Normungsinstitut |
| PDF | Portable Document Format | Dokument, das überall gleich aussieht |
| PUE | Power Usage Effectiveness | Gesamtstrom eines Rechenzentrums im Verhältnis zum Serverstrom |
| ReLU | Rectified Linear Unit | Aktivierungskurve, die Negatives auf null setzt |
| ROC | Receiver Operating Characteristic | Treffer und Fehlalarme bei jeder Schwelle |
| AUC | Area Under the Curve | Fläche unter der Kurve; 0,5 ist Münzwurf, 1 perfekt |
| SNR | Signal-to-Noise Ratio | Verhältnis von Signal zu Rauschen |
| TL | Türk lirası | türkische Lira |
| UTF-8 | Unicode Transformation Format, 8 bit | gemeinsame Tabelle, die Buchstaben in Bytes übersetzt |
| VS Code | Visual Studio Code | kostenloser Code-Editor von Microsoft |
| XOR | exclusive or | „entweder oder, nicht beides“ |

<!-- /otomatik -->

## Die Zehn-Minuten-Aufgabe
Die Szenennummer steht in der Liste oben in der Zeile „Eine Aufgabe in zehn Minuten lösen“.

1. **3 Minuten, anfragen:** Lassen Sie eine Anfrage zu `antraege.csv` mit Ziel, Kontext, Grenze und Ergebnis schreiben.
2. **4 Minuten, rechnen:** In Excel Status = Offen filtern, nach Datum sortieren, Beträge addieren: `=SUMMEWENN(D2:D6;"Offen";C2:C6)`.
3. **3 Minuten, prüfen:** T-102, T-103, T-104; 3 Datensätze, 750 TL.
4. **Zusatz:** In `qualitaetsfehler.csv` steht T-202 zweimal, bei T-203 fehlt der Betrag. Die Summe wird nicht als endgültig ausgegeben, keine Zeile gelöscht.

Lassen Sie keine echten oder personenbezogenen Daten verwenden.

Zeigt Excel eine ganze Zeile in einer Zelle, importieren Sie die Datei über Daten > Aus Text/CSV und wählen das Komma als Trennzeichen.

## Fertige Anfragen
Achtzehn Anfragen zum Kopieren für Desktop-App, IDE und Kommandozeile: `beispieldateien/fertige-anfragen.md`. Sie können sie an die Teilnehmenden verteilen.

## Aktuell halten
- **Modellnamen, Preise und Punktzahlen** sind vom 27.12.2026. Ändern sie sich, passen Sie die Tabellen `FIYAT`, `ENDEKS` und `BOYUT` in `src/deney.ts` an und bauen neu.
- **Ändert sich ein Text,** passen Sie Englisch und Deutsch in `src/dil/ceviri.json` an; `node tools/dil.mjs de` listet Fehlendes auf, auch die Tests melden es.
- **Ändert sich die Reihenfolge der Szenen,** erneuert `node tools/belge.mjs` alle Nummern in diesem Leitfaden.
