---
trigger: always_on
---

# Multi-KI-Regel: Umgang mit weiteren KI-Perspektiven im Projekt

Wenn ein anderer KI-Agent oder ein weiteres KI-Modell (z. B. Kimi, Claude, GPT, DeepSeek, Mistral) zu diesem Projekt hinzugefügt oder um eine eigene Lösungsempfehlung gebeten wird, gelten **zwingend** folgende Regeln:

1. **Datenablage, UI-Anbindung & Schutz bestehender Einträge:**
   - Alle KI-Lösungsempfehlungen werden ausschließlich in `data/ai-perspectives.json` im Array `perspectives[]` gespeichert und von `src/components/AiPerspectives.tsx` sowie `src/components/NeighborStrategyMap.tsx` (Kapitel `#ki-loesungen`) gerendert.
   - Bestehende Einträge anderer KI-Modelle in `perspectives[]` dürfen niemals gelöscht oder überschrieben werden; ergänze oder aktualisiere nur dein eigenes Modell.
   - Redaktionelle/journalistische Fakten in `data/actors.json` und `data/corridors.json` dürfen niemals mit KI-Empfehlungen vermischt werden.

2. **Explizite KI-Kennzeichnung & Modellnennung:**
   - Jeder neue Eintrag in `perspectives[]` MUSS sich selbst klar als KI-Perspektive ausweisen und den exakten, menschenlesbaren Modellnamen (`modelName`), den Anbieter (`provider`), das Datum (`date`, `YYYY-MM-DD`) sowie eine eindeutige `badgeColor` angeben.

3. **Pflicht zur länderweisen Nachbar-Analyse (`neighborAssessments[]`):**
   - Jeder Eintrag in `perspectives[]` MUSS das Array `neighborAssessments[]` für **alle 6 direkten Nachbarländer** (`iran`, `turkmenistan`, `uzbekistan`, `tajikistan`, `china`, `pakistan`) plus **2 regionale Großmächte** (`russia`, `india`) enthalten (insgesamt 8 Objekte).
   - Pflichtfelder pro Land: `countryId`, `countryName`, `isDirectNeighbor` (`true` bei den 6 direkten Nachbarn, `false` bei Russland & Indien), `stance` (`"stabilizer" | "leverage" | "conflict" | "distance" | "pragmatic"`), `leverageScore` (`0–10`), `recommendedAction` (1–2 konkrete Sätze), `obstacle` (1 Satz).

4. **Identischer Standard-Prompt:**
   - Neue KI-Perspektiven müssen auf dem exakt unveränderten `benchmarkPrompt` aus `data/ai-perspectives.json` basieren, damit alle Modelle unter identischen Bedingungen vergleichbar bleiben. Ändere `benchmarkPrompt` niemals ohne ausdrückliche Anweisung des Users.

5. **Pflicht zur Synthese-Aktualisierung (Unterschiede & Gemeinsamkeiten):**
   - Sobald ein weiteres KI-Modell in `perspectives[]` ergänzt wird, MUSS das Objekt `synthesis` in `data/ai-perspectives.json` sofort aktualisiert werden:
     - `lastUpdated`: aktuelles Datum (`YYYY-MM-DD`)
     - `comparisonSummary`: prägnante Zusammenfassung über alle erfassten Modelle
     - `consensusPoints`: Punkte, bei denen alle erfassten KI-Modelle übereinstimmen
     - `divergencePoints`: konkrete Unterschiede (z. B. Fokus auf Sanktionen vs. Verhandlung, Wirtschaftshebel vs. Basis-Empowerment, Rolle von Nachbarstaaten vs. Westen)
     - `neighborDivergenceHighlight`: bei welchem konkreten Nachbarland sich die KI-Empfehlungen am deutlichsten unterscheiden oder gleichen

6. **Abschluss-Verifikation:**
   - Nach jeder Ergänzung in `data/ai-perspectives.json` müssen `npm run build` und `npx tsc --noEmit` fehlerfrei durchlaufen.

7. **Mehrsprachige Wiedergabe:**
   - Kanonische KI-Empfehlungen und der Benchmark-Prompt bleiben unverändert in `data/ai-perspectives.json`.
   - Übersetzungen in `src/i18n/messages/` sind ausschließlich lokalisierte Wiedergaben bestehender Inhalte und dürfen weder neue KI-Positionen noch veränderte Bewertungen einführen.
   - Der Benchmark-Prompt wird nicht übersetzt; er bleibt für jeden Modellvergleich exakt gleich.
