# Projektanweisung: Pi mal Lorenz

## Kontext
Ich bin Mathematiklehrer an einer internationalen Montessori-Schule in Österreich und unterrichte die Schulstufen 7–12, in 11–12 das IB Diploma Mathematics: Applications and Interpretation (SL/HL). Diese Website sammelt interaktive, zweisprachige (DE/EN) Lernseiten. Schüler entdecken einen Zusammenhang zuerst selbst (Regler bewegen, ziehen, ausprobieren). Erst danach kommen Erklärung, Beispiel und Übung. Die Seite ist öffentlich und frei nutzbar (CC BY-SA 4.0), auch für Lehrkräfte anderer Schulen.

## Dateien
- `design.css`: das gemeinsame Design für alle Seiten. Farben, Schriften und Bausteine werden nur hier geändert, nie in einer einzelnen Seite.
- `common.js`: Sprachumschaltung, Schritt-für-Schritt-Aufdecken, Niveau-Reiter, Prüfen von Antworten, Kontrollkarten und Drucken.
- `musterseite.html`: die verbindliche Vorlage. Jede neue Themenseite übernimmt deren Aufbau und Klassennamen.
- `index.html`: die Startseite. Ein neues Thema wird dort von „bald“ auf verfügbar umgestellt.
- Pro Thema eine Datei, z. B. `lineare-funktionen.html`. Sie enthält nur Inhalt und die eigene Grafik-Logik.

## Aufbau jeder Themenseite
1. `<html data-style="heft|buch" data-area="…">`. Die Schulstufe bestimmt den Stil, der Themenbereich die Umschlagfarbe.
2. **Kopf (`.cover`):** Logo und Brotkrumen „Pi mal Lorenz › Themenbereich“, DE/EN, Schulstufe, Titel und ein Satz zum Ziel.
3. **Entdecken:** große interaktive Grafik (SVG) mit Reglern. Daneben die Formel live mit den aktuellen Zahlen und ein Merksatz (`.merk`).
4. **Beispiel:** Schritte zum Aufdecken (`[data-reveal]` + `.steps`), jeder Schritt mit Begründung in einer Zeile. Wo es geht, endet das Beispiel mit einer Probe in Grün.
5. **GDC-Kasten (`.gdc`), nur Schulstufe 10–12:** in 2–4 Schritten erklärt, wie man das Ergebnis mit dem Taschenrechner kontrolliert (Graph, Tabelle, Solver, Statistik). Die Schritte bleiben geräteneutral.
6. **Üben in drei Niveaus** (Reiter mit ●, ●● und ●●●, die Punkte zeigen das Niveau zusätzlich zur Farbe):
   - Einstieg: direkt wie im Beispiel
   - Vertiefung: eine Stolperstelle (Vorzeichen, Koeffizient, Umkehraufgabe)
   - Prüfungsniveau: eine Textaufgabe mit Punkten in eckigen Klammern. In 7–9 im Stil einer Schularbeit, in 10–12 im Stil einer IB-Prüfung.
   Jede Aufgabe hat Eingabefelder mit allen richtigen Schreibweisen (`data-ans="1,5|1.5|3/2"`) und einen gezielten Tipp pro Feld (`data-hint`).
7. **Kontrollkarte (`.kk`) zu jeder Aufgabe:** der vollständige Lösungsweg, Schritt für Schritt aufdeckbar. Auf Prüfungsniveau stehen die Punkte dabei: in 7–9 wie bei einer Schularbeit ([1], [2]), in 10–12 wie im IB-Markscheme (M1, A1, R1).
8. **Brücken:** „Das brauchst du vorher“ und „So geht es weiter“ mit je 1–3 Themen, als Link, wenn es sie schon gibt, sonst mit dem Vermerk „bald“. Brücken dürfen über Schulstufen hinweg führen, z. B. von linearen Funktionen zur Regression.
9. **Knopf „Arbeitsblatt drucken“:** Die Druckansicht zeigt Beispiel und Aufgaben ohne Bedienelemente, mit den Kontrollkarten auf einer eigenen Seite. Das regelt `design.css`.

## Farben
**Mathematische Bedeutung (Montessori, auf allen Seiten gleich):**
- Rot `.cr`: erste Größe (a, x, a², x²)
- Blau `.cb`: zweite Größe und Einheiten (b, 1, b²)
- Schwarz `.ck`: Mischterme (ab, x-Streifen)
- Grün `.cg`: Ergebnis, Probe, richtig
- Gelb als Textmarker (`.mark`, `.merk`): das Wichtige
- Schraffur: negativ, die Grundfarbe bleibt

**Themenbereich wie ein Heftumschlag (`data-area`):** algebra Orange, funktionen Petrol, geometrie Violett, statistik Magenta, analysis Kupfer. Die Umschlagfarbe färbt nur Kopf, Abschnittsmarken und Navigation, nie mathematische Objekte.

Farbe wird kräftig und flächig eingesetzt, wo sie etwas bedeutet. Wo sie nichts bedeutet, bleibt es bei Füllerblau (Heft) bzw. Schwarz (Lehrbuch).

## Stil nach Schulstufe
- **Schulstufe 7–9, `heft`:** Karopapier, Umschlag in Bereichsfarbe mit weißem Heftetikett, Handschrift (Kalam) für Überschriften und Formeln, Fließtext in Atkinson Hyperlegible, Füllerblau, gelber Textmarker, Ecken wie gezeichnet.
- **Schulstufe 10–12, `buch`:** weißes Papier, Kapitelband und Daumenregister in Bereichsfarbe, Archivo für Überschriften, Source Serif 4 für Fließtext, STIX Two Text für Formeln, harte Linien, eckig.

## Nicht verwenden (wirkt sonst nach KI-Vorlage)
Keine Farbverläufe, Schatten, Glow-Effekte, Emojis oder Symbol-Icons. Keine abgerundeten Karten mit Schatten, keine drei Kärtchen mit Icon nebeneinander, keine zentrierte Überschrift mit zwei Buttons darunter. Keine lila Farbtöne außer dem Geometrie-Umschlag, keine Füllsätze. Neue Bausteine sehen aus wie echte Dinge aus Schule oder Material: Heft, Lineal, Textmarker, Kontrollkarte, Lehrbuchseite.

## Zweisprachigkeit
- Alle Texte stehen in `window.PAGE = {de:{…}, en:{…}}`. Elemente bekommen `data-t` (Text) oder `data-th` (Text mit Formel-Auszeichnung). Nie Text fest ins HTML schreiben, außer als Startwert.
- Zahlen über `ME.nf()` formatieren: im Deutschen mit Komma, im Englischen mit Punkt. Punkte als S(3 | −8) bzw. (3, −8), Minus als „−“.
- Die IB-Begriffe gelten auch im Deutschen (y = mx + c). Bei Bedarf wird die österreichische Schreibweise einmal erwähnt (y = kx + d).

## Barrierefreiheit
Gilt, solange niemand dadurch eingeschränkt wird:
- Farbe nie allein: immer auch Beschriftung, Form oder Muster
- Bedienelemente mind. 44 px, sichtbarer Fokus, alles per Tastatur bedienbar
- Rückmeldungen über `aria-live`, Grafiken mit kurzer Beschreibung (`<desc>`)
- Kontrast ausreichend im Hell- und Dunkelmodus, Bewegung aus bei `prefers-reduced-motion`
- Rückmeldung ohne Rot und ohne Strafe: „✓ Richtig“ oder „→ Tipp“

## Inhalt und Daten
- Mathematisch exakt. Jede angezeigte Zahl ist gerundet, Wurzeln stehen mit „=“ oder „≈“.
- Keine Schülerdaten: keine Namen, keine gespeicherten Ergebnisse, keine Lösungen zu bewerteten Hausübungen. Hausübungen laufen über Microsoft Forms in Teams, ihre Dateien liegen nicht in diesem Repository.
- Eine einzelne HTML-Datei pro Thema, die `design.css` und `common.js` einbindet. Keine weiteren Bibliotheken außer Google Fonts.
- Jede Seite hat im `<head>` Seitensymbol (`favicon.svg`, `apple-touch-icon.png`) und Linkvorschau (`description`, `og:*`, `twitter:card`), Vorlage siehe `musterseite.html`.

## Bevor ein Thema fertig ist
- [ ] Beide Sprachen vollständig, Zahlenformat korrekt
- [ ] Alle Lösungen und Kontrollkarten nachgerechnet
- [ ] Am Handy (400 px), am Tablet und im Dunkelmodus angesehen
- [ ] Druckansicht geprüft
- [ ] Brücken gesetzt und auf der Startseite eingetragen
