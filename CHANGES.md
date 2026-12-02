# Änderungen

## Unreleased
- **Breaking**: Zotero 10 und älter werden nicht mehr unterstützt — Voraussetzung ist Zotero 11 (`strict_min_version = "11.0"`). Installationen auf Zotero 10 bleiben automatisch auf v0.5.2 stehen (das Update wird wegen der Versionsgrenze nicht angeboten)
- **Kompatibilität mit Zotero 11** (`strict_max_version = "11.*"`)
- **Fix**: DDC-/BC-Picker-Dialoge öffneten unter Zotero 11 leer — Fx153 lädt das `about:blank` des Dialogs bereits fertig, bevor der `DOMContentLoaded`-Listener hängt. Der Dialoginhalt baut jetzt auf `document.readyState` (robust gegen jede Lade-Zeit), und die Picker-Konfiguration wird direkt an `build()` übergeben statt über den legacy `window.arguments`-Mechanismus
- Bootstrap lädt das Bundle via `loadSubScriptWithOptions(…, { allowUnsafeURL: true })` — Fx153 verweigert `file:`/`jar:`-Subscripts künftig ohne diese Option
- L10n der Picker wird asynchron vorgeladen und gecacht; kein `formatValueSync` mehr (das sync-Fluent-API wird von Mozilla zurückgefahren)
- Multi-Window-Rüstzeug für Zotero 11: Menü-/Shortcut-Aktionen arbeiten im Fenster, in dem sie ausgelöst wurden (statt `getMainWindow()`/`getActiveZoteroPane()`)

## v0.5.2
- Kompatibilität mit Zotero 10

## v0.5.1
- **Feature**: Neuer Bestellcode `PB` (Paperback) in neuer Picker-Gruppe „Format"
- Standortcheck-Tags mit `__`-Präfix, damit sie im Tag-Selektor ganz oben einsortiert werden; alte unprefixte Tags werden beim nächsten „Standorte abfragen"-Lauf automatisch ersetzt
- README dokumentiert jetzt die DDC-/BC-Picker (Gruppen, Footer-Chips, Tastenkürzel, Shortcuts, Freitext)

## v0.5.0
- **Feature**: DDC-Tag-Picker mit DNB-CH-Klassifikation — searchable Dialog mit Multi-Select über alle markierten Items
- **Feature**: BC-Tag-Picker (Bestellcodes) mit Freitext-Fallback für seltene Codes
- **Feature**: Konfigurierbare Keyboard-Shortcuts für beide Picker (default `Ctrl+Alt+D` / `Ctrl+Alt+B`)
- **Feature**: Preference-Pane zum Rebinding der Shortcuts (Format: `accel,alt,K`)
- Multi-Item-Picker zeigt bereits vergebene (●) und teilweise vergebene (◔) Codes inline an

## v0.4.0
- **Breaking**: Zotero 7 wird nicht mehr unterstützt (`strict_min_version = "8.0"`)
- Menüregistrierung auf `Zotero.MenuManager` umgestellt (deklarativ, fenster­übergreifend, automatisches Cleanup)
- Debug-Menüpunkt „Bestellnotizen löschen" schaltet sich zur Laufzeit über die Debug-Pref um — kein Plugin-Restart mehr nötig

## v0.3.4
- Zotero 9 Kompatibilität

## v0.3.3
- Feature: Debug-Modus mit Zeitstempel für Bestellnotizen
- Feature: Funktion zum Löschen von Bestellnotizen (im Debug-Modus)
- Verbesserung: Validierung und Logging für Bestellnotizen
- Verbesserung: Batch-Speicherung über Zotero.DB.executeTransaction

## v0.3.2
- Bugfix: Fallback-Defaults für Preferences, wenn Zotero die Defaults aus prefs.js beim Update nicht lädt

## v0.3.1
- Bugfix: Preference-Handling

## v0.3.0
- Zotero 8 Kompatibilität
- Migration zu zotero-plugin-scaffold
- Neue Build-Config mit TypeScript Hooks
- Automatische update.json Generierung
- Preference Utility Wrapper
- Bereinigung veralteter Dateien

## v0.2.12
- Wechsel zu Unix Zeilenenden (LF)
- Lokaler Release-Workflow

## v0.2.11
- Kompatibilität mit Zotero 6 und 7 (Legacy-Code eingefroren und wird in einer der kommenden Versionen entfernt; neue Features nur noch in der Zotero 7 Codebase).
- Automatisierter Build- und Publish-Workflow
- Automatisierte Unit- und Integrationtests

## 0.2.10
- Rapido-Titel korrekt anzeigen

## 0.2.9
- Mehrere Bestellcode-Tags korrekt im Feld Band speichern

## 0.2.8
- Kompatibilitätsupdate für Zotero 6.0

## 0.2.7
- Support für Etat-Codes

## 0.2.6
- EBA-Pakete über "TEMP" identifizieren
- Speicherort der Standorte wählbar (Extra/Zusammenfassung)

## 0.2.5
- neue Funktion: Bestellnotizen in Abstract verschieben

## 0.2.4
- Bibliothek Mittelstrasse zur Liste der Kurierbibliotheken hinzugefügt

## 0.2.3
- Default-Prefs in XPI integriert

## 0.2.2
- Fehlerkorrekturen

## 0.21
- Namensänderung zu Swisscovery UB Bern Locations
- kleinere Anpassungen wegen Swissbib->Swisscovery (z.B. Namen der Tags)
- Verbesserungen beim Tagging von E-Medien

## 0.2
- Wechsel zu Swisscovery (IZ UB Bern)

## 0.1.5

- Bibliothek Unitobler (B410) ist nun in Liste der Kurierbibliotheken

## 0.1.4

- Eintrag im Kontextmenü erscheint nun auch, wenn Zotero auf Englisch ausgeführt wird.


## 0.1.3

- Monatszählung korriert

## 0.1.2
- ISBN Überprüfung korriert
- Automatischer Updatemechanismus eingeführt
