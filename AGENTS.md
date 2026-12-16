# Project Rules & Multi-AI Protocol

Dieses Repository bildet die interaktive Geopolitik-Datenvisualisierung **„Afghanistan & die Nachbarn“** (Next.js App Router, TypeScript, Tailwind CSS v4).

**Commit-Nachrichten:** Schreibe den Betreff und einen optionalen Nachrichtentext immer auf Englisch. Das gilt auch für selbst verfasste oder bearbeitete Merge-, Squash- und Revert-Nachrichten. Die Sprachregeln für Dokumentation, Oberfläche und Gespräche bleiben unverändert.

## Verbindliche Regel beim Ergänzen weiterer KI-Modelle (Multi-AI-Vergleich)

Wenn künftig weitere KI-Modelle oder KI-Agenten (z. B. Kimi, Claude, GPT, DeepSeek, Mistral, Llama) zu diesem Projekt hinzugefügt werden, um ihre eigene Sichtweise zur Lösung des Afghanistan-Konflikts und zum Schutz von Frauenrechten einzubringen, **müssen** folgende Punkte eingehalten werden:

1. **Einbauort & Nicht-Überschreiben:** Füge das neue Modell als Objekt in `perspectives[]` in `data/ai-perspectives.json` hinzu (`src/components/AiPerspectives.tsx` rendert diese Datei dynamisch). Bestehende Einträge anderer KIs dürfen niemals überschrieben oder gelöscht werden.
2. **Explizite KI-Ausweisung & Modellnennung:** Jede Empfehlung muss ausdrücklich als KI-Perspektive gekennzeichnet bleiben und `modelName`, `provider`, `date` (`YYYY-MM-DD`) sowie alle Strategie-Felder (`coreThesis`, `strategyPillars`, `roleNeighborsVsWest`, `womenEmpowermentFocus`, `blindSpot`, `weights`) vollständig ausfüllen.
3. **Pflicht-Bewertung aller Nachbarländer (`neighborAssessments[]`):** Jede KI muss für **alle 6 direkten Nachbarländer** (`iran`, `turkmenistan`, `uzbekistan`, `tajikistan`, `china`, `pakistan`) sowie die **2 regionalen Großmächte** (`russia`, `india`) — insgesamt 8 Einträge — eine eigene Einschätzung in `neighborAssessments[]` hinterlegen (`countryId`, `countryName`, `isDirectNeighbor`, `stance`, `leverageScore` `0–10`, `recommendedAction`, `obstacle`), damit die interaktive Vergleichskarte (`src/components/NeighborStrategyMap.tsx`) alle Modelle länderweise gegenüberstellen kann.
4. **Unveränderter Benchmark-Prompt:** Beantworte exakt den in `data/ai-perspectives.json` hinterlegten `benchmarkPrompt`, ohne ihn umzuschreiben, damit ein fairer 1:1-Vergleich gewahrt bleibt.
5. **Pflicht zur Aktualisierung des KI-Vergleichs (`synthesis`):** Jede Ergänzung eines weiteren Modells verpflichtet dazu, auch `synthesis` in `data/ai-perspectives.json` sofort mit zu aktualisieren:
   - `consensusPoints`: Wo haben die erfassten KIs **gleiche Ansichten**?
   - `divergencePoints`: Wo **unterscheiden** sich die KIs in Priorität, Risikoabwägung oder Strategie?
   - `neighborDivergenceHighlight`: Bei welchem Nachbarland gehen die Einschätzungen der KIs am stärksten auseinander?
   - `comparisonSummary` & `lastUpdated`: kurze Gesamteinordnung über alle Modelle hinweg.
6. **Trennung von Fakten und KI-Meinung:** Vermische niemals journalistische Daten (`data/actors.json`, `data/corridors.json`) mit KI-Empfehlungen (`data/ai-perspectives.json`).
7. **Build-Check:** Nach jeder Änderung `npm run build` und `npx tsc --noEmit` ausführen.

## Digital Experience ist ein Freigabekriterium

- Neue oder geänderte Dossier-Abläufe müssen ohne Vorwissen verständlich sein: nächste Handlung, Bedeutung des Ergebnisses und Rückweg sichtbar machen. Beispiel für aktives Lernen: eine Kartenansicht wählen, eine andere Perspektive vergleichen und am Beleg nachvollziehen, warum sich die Einschätzung ändert. Eine gleichwertige Liste bietet Zugang ohne Karte; fehlen Karte oder Quellen, Fehler erklären und einen nutzbaren Rückweg anbieten.
- Bei jeder solchen Änderung den Erstzugang aus einer normalen Dossier-Adresse auf Handy und per Tastatur prüfen, einschließlich Fokus, 44 × 44 CSS-Pixel für primäre Touch-Aktionen, lesbarer Legenden und einer RTL-Sprache. Helle und dunkle Varianten sowie reduzierte Bewegung prüfen, soweit die Darstellung sie anbietet. Beobachtung und Prüflücken dokumentieren statt pauschal Barrierefreiheit zu behaupten.
- Fakten, Modellannahmen und KI-Positionen bleiben in der Oberfläche klar getrennt. Fiktive Übungen und reale Daten deutlich kennzeichnen. Erkenntnis durch Vergleich statt Punkte, Ranglisten oder Wettbewerb über reale Gewalt und menschliches Leid.

## Mehrsprachigkeit

- Die Anwendung unterstützt Deutsch (`de`), Englisch (`en`), Mandarin (`zh`), Persisch (`fa`) und Urdu (`ur`); Persisch und Urdu werden rechts nach links dargestellt.
- Die deutschen Originaltexte in `data/` und der deutsche `benchmarkPrompt` bleiben die kanonischen Inhalte. Die Kataloge in `src/i18n/messages/` enthalten ausschließlich lokalisierte Wiedergaben, keine zusätzlichen journalistischen Fakten oder neuen KI-Positionen.
- Der `benchmarkPrompt` bleibt auch in der Mehrsprachigkeitsverwaltung unübersetzt und unverändert (`translate="no"`), damit kopierte Prompts identisch bleiben.
- Sprachwahl wird in `localStorage` und als `lang`-URL-Parameter gespeichert. Auch `/api/card` akzeptiert `lang`, damit exportierte PNGs der UI-Sprache entsprechen.

## Produktphasen im ABCThinking-Ökosystem

Bei neuen oder geänderten Produktvorhaben Phase (P1/P2/P3), Status und Beleg getrennt halten. [Repo-Zuordnung und Abnahmekriterien](PRODUCT_PHASES.md). Bestehende Planung und Priorisierung bleiben unverändert.
