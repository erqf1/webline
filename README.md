# Webline

Doppelklick auf eine HTML-Datei, und sie läuft wie ein eigenes Programm – in ihrem eigenen Fenster, ohne Adressleiste, ohne Tabs, ohne Browser drumherum. Alle so gestarteten Dateien landen nebenbei in einem Menü, falls du sie mal wiederfinden willst. Läuft unter Windows, Linux und macOS.

Außer HTML öffnet Webline auch **PDFs** (Blättern, Zoom, Suchen, **Drucken**), **SVG**, **XHTML**, Webarchive (**MHTML**), **Bilder**, **Videos**, **Musik** und **Textdateien** – Markdown wird als Dokument angezeigt, JSON eingerückt, CSV als Tabelle.

**[Releases](https://github.com/erqf1/webline/releases)** · Lizenz: [Apache 2.0](LICENSE)

## Fertige Pakete

| System | Optionen |
| --- | --- |
| Windows | **Installer** (`Webline-Setup-*.exe`, trägt Webline bei „Öffnen mit“ für `.html`, `.htm`, `.pdf`, `.svg`, `.xhtml`, `.mhtml` und `.md` ein) oder **portabel** (`Webline-*-portable.exe`, keine Installation) |
| Linux | `.deb` (Debian/Ubuntu), `.pacman` (Arch) oder `.tar.gz` (portabel, jede Distribution) |
| macOS | `.zip` für Apple Silicon oder Intel (App-Bundle, immer portabel) |

Bei der Windows-Installation lässt sich der Zielordner frei wählen (Assistent, kein „One-Click“-Installer). Das Desktop-Symbol legt nur die Erst-Installation an – Updates lassen es, wo es ist (und bringen ein gelöschtes nicht zurück), Deinstallieren entfernt es. Alle Downloads: [Releases-Seite](https://github.com/erqf1/webline/releases).

### Linux

`.deb` und `.pacman` installieren sich wie gewohnt über den Paketmanager der Distribution. Bei `.tar.gz`: entpacken, dann `./webcase` ausführen. Startet die App mit einer Meldung zum „SUID sandbox helper“ nicht (z. B. Ubuntu 24.04+):

```bash
sudo chown root:root chrome-sandbox && sudo chmod 4755 chrome-sandbox   # empfohlen
./webcase --no-sandbox                                                  # Notlösung, schwächere Isolation
```

### macOS

Die App ist **nicht signiert** (Signieren geht nur auf einem Mac mit Apple-Entwicklerkonto). Einmalig nach dem Entpacken im Terminal:

```bash
xattr -cr Webline.app
codesign --force --deep --sign - Webline.app   # nötig auf Apple Silicon
```

Beim ersten Start ggf. Rechtsklick → „Öffnen“.

## Bedienung

| Aktion | So geht's |
| --- | --- |
| HTML-Datei starten | Doppelklick auf die Datei, oder „Öffnen mit“ → Webline (nach der Installation) |
| Programm zur Liste hinzufügen | **HTML hinzufügen** (Strg+O, auf dem Mac ⌘O) oder Datei ins Fenster ziehen |
| Webseite als Programm | **Webseite hinzufügen** und Adresse eintippen, z. B. `mert.win/help` (ohne `https://` geht auch) |
| Webseite vom Desktop starten | an der Karte **Verknüpfung auf dem Desktop** – startet die Seite per Doppelklick direkt in ihrem Fenster |
| Eigenes Symbol | an der Karte **Symbol ändern**: Bild auswählen, Symbol der Webseite nehmen oder zurück zum Standard |
| Aus der Liste starten | Karte anklicken (oder Enter) |
| Umbenennen / Entfernen | Symbole oben rechts an der Karte (oder F2 / Entf) |
| Suchen | Strg+F (⌘F) |

Der Name eines Programms ist der `<title>` der HTML-Datei (sonst der Dateiname) und lässt sich ändern. Entfernen löscht nur den Eintrag, nie die Datei.

### Webseiten als Programm

Jede Webseite kann wie eine HTML-Datei laufen: **Webseite hinzufügen** → Adresse eintippen, z. B. `mert.win/help`. Der Name kommt aus dem `<title>` der Seite und lässt sich ändern. Sie startet in ihrem eigenen Fenster ohne Adressleiste, mit eigenem dauerhaftem Speicher (Anmeldungen bleiben erhalten), Downloads und Tastenkürzel wie bei HTML-Programmen. Links innerhalb derselben Seite bleiben im Fenster, fremde Seiten öffnen im Browser. Über die Karte gibt es eine **Desktop-Verknüpfung** (Windows, Linux) – Webline lässt sich auch direkt mit einer Adresse starten: `Webline https://mert.win/help`.

**Symbol ändern** (an der Karte): ein eigenes Bild (PNG, JPG, WebP, GIF, SVG, ICO …) oder das Symbol der Webseite (größtes aus `<link rel=icon>`, Apple-Touch-Icon, Web-App-Manifest oder `/favicon.ico`). Es wird als PNG und ICO in `userData/icons` gespeichert und erscheint auf der Kachel, als Fenster-Symbol und in der Desktop-Verknüpfung (eine vorhandene Verknüpfung wird mit aktualisiert).

**Passwörter:** Nach dem Anmelden fragt Webline „Passwort speichern?“ (Speichern / Nicht jetzt / Nie für diese Seite). Später das Benutzer- oder Passwortfeld anklicken, eine kleine Auswahl der gespeicherten Konten erscheint. Ein Klick darauf (oder `↓` + `Enter`) füllt aus, ungefragt wird nichts in die Seite geschrieben. Gespeichert wird je Programm und Seite, verschlüsselt mit dem Schlüsselbund des Systems (Windows: DPAPI, macOS: Schlüsselbund, Linux: GNOME-Schlüsselbund/KWallet). Ohne sicheren Schlüsselbund speichert Webline keine Passwörter. Verwalten, löschen und abschalten unter Einstellungen → Passwörter.

**`F6` – Adresse vorübergehend ändern:** öffnet über der Seite ein Eingabefeld mit der aktuellen Adresse. Die neue Adresse gilt nur in diesem Fenster; das Programm behält seine gespeicherte Adresse. Zurück (`Alt+←`, auf dem Mac `⌘[`, oder die Zurück-Taste der Maus) bzw. Schließen bringt dich wieder hin.

Zur eigenen Seite zählen auch die Varianten mit und ohne `www` und Subdomains (z. B. `help.mert.win`). Ein Klick auf eine fremde Seite öffnet den Browser, das Fenster bleibt dort, wo man war – samt Scroll-Position.

### Zwei Wege, die App zu starten

- **Eine HTML-Datei öffnen** (Doppelklick, „Öffnen mit“, oder eine Datei auf die App-Datei ziehen): überspringt das Menü und startet diese eine Datei sofort in ihrem eigenen Fenster. Sie wird dabei automatisch der Liste hinzugefügt, falls noch nicht vorhanden. Schließt du das Programm, beendet sich die App wieder – genau wie bei einem eigenständigen Programm.
- **Die App selbst öffnen** (Doppelklick auf die `.exe`/`.app`, ohne Datei): zeigt das Menü mit allen gespeicherten Programmen.
- **Mit dem System starten** (1.15, Einstellungen, standardmäßig aus): Webline startet beim Anmelden unsichtbar (`--hidden`) mit Symbol im Infobereich (Öffnen, Beenden). HTML-Dateien gehen dann per Doppelklick sofort als Programm auf; Schließen des Startfensters versteckt Webline nur, und nach dem letzten Programm bleibt Webline im Hintergrund. Windows/macOS über die Anmeldeelemente, Linux über `~/.config/autostart` (`src/autostart.js`).

### Sprache und Tastenkürzel

Über das Zahnrad oben rechts im Menü: Sprache (Englisch ist Standard, Deutsch umschaltbar) und alle Tastenkürzel. Taste anklicken, neue Kombination drücken – Esc bricht ab, die Rücktaste entfernt die Taste. Hat eine andere Aktion die Taste schon, verliert sie sie (mit Hinweis). Die Tabelle unten zeigt die Standardbelegung.

### Tasten im laufenden Programm

| Taste | Wirkung |
| --- | --- |
| `F11` | Vollbild ein/aus (macOS: auch Ctrl+⌘F) – startet standardmäßig maximiert, nicht im Vollbild |
| `Strg+W` / `⌘W` (oder `Alt+F4`) | Programm beenden, zurück zum Launcher |
| `F5` / `Strg+Shift+R` | Neu laden / Cache umgehen |
| `Strg+J` / `⌘J` | Download-Liste ein/aus |
| `Strg+P` / `⌘P` | Drucken (bei PDFs das ganze Dokument) |
| `F6` | Adresse vorübergehend ändern (nur Web-Programme) |
| `Alt+←` / `⌘[` | Zurück (auch die Zurück-Taste der Maus) |
| `F12` | Entwicklertools |

`Esc` bleibt bewusst dem Programm überlassen (z. B. für Pausemenüs).

### Downloads

Downloads laufen wie im Browser, ohne dass sich ein Browser öffnet:

- **Ohne Nachfragen:** Dateien landen sofort im normalen Downloads-Ordner (gleichnamige Dateien bekommen " (1)", " (2)" … angehängt).
- **Download-Blase** oben rechts im Programmfenster: Fortschritt, Geschwindigkeit, Restzeit, Pausieren/Fortsetzen, Abbrechen, Erneut versuchen; fertige Dateien per Klick öffnen oder im Ordner zeigen. Sie klappt sich nach ein paar Sekunden zu einem kleinen Knopf mit Fortschrittsring zusammen; `Strg+J` (`⌘J`) öffnet sie wieder.
- **Taskleiste:** Der Fortschritt erscheint auch auf dem Taskleisten-Symbol (bzw. im Dock).
- **Verlauf:** Über das Pfeil-Symbol im Menü (neben der Suche) siehst du alle Downloads; Löschen entfernt auch die Datei von der Festplatte.

Nur echte Web-Links (normale Seiten, keine Downloads) öffnen weiterhin im Standardbrowser.

## Gut zu wissen

- **Stil wie das System:** Das Startfenster sieht unter Windows aus wie ein Programm von Windows 11 (Titelleiste mit den Fensterknöpfen von Windows, Segoe UI Variable, Mica unter Windows 11), unter Linux wie ein GNOME-Programm (Kopfleiste mit Suche in der Mitte, flache Knöpfe, Karten). Einstellungen → Stil: Automatisch, Windows 11, GNOME, **Klassisch (altes Design)**, Minimal oder Acryl – der Wechsel wirkt sofort, auch der Fensterrahmen. Die Programmfenster selbst bleiben wie gehabt.
- **Eigener Speicher pro Programm:** `localStorage`, IndexedDB, Cookies usw. sind pro Programm getrennt und bleiben erhalten – auch wenn du ein Programm entfernst und später wieder hinzufügst (solange der Dateipfad derselbe ist).
- **Relative Dateien** (CSS, Skripte, Bilder neben der HTML-Datei) werden normal geladen. WebGL und WebGPU laufen mit Hardwarebeschleunigung.
- **Links ins Web** (`http`/`https`) öffnen im Standardbrowser statt das Programm zu ersetzen.
- **Verschobene Dateien** werden in der Liste als „Datei fehlt“ markiert. Entfernen und am neuen Ort wieder hinzufügen.
- **Die Liste liegt in** `%APPDATA%\Webline\library.json` (Windows), `~/Library/Application Support/Webline/` (macOS), `~/.config/Webline/` (Linux).
- **Bekannte Einschränkung:** Der Windows-Installer trägt beim Deinstallieren den „Öffnen mit“-Eintrag nicht automatisch wieder aus (electron-builder-Verhalten). Harmlos – der Eintrag verweist danach nur ins Leere.

## Entwickeln & selbst bauen

```bash
npm install                             # einmalig
node node_modules/electron/install.js   # falls Electron danach nicht startet (lädt das Programm nach)
npm start                               # Entwicklungsversion
npm run build:win                       # Installer + portable (dist/)
npm run build:linux                     # .deb/.pacman/.tar.gz - braucht das Linux-Tool "fpm" (siehe unten)
npm run build:mac                       # nur auf einem echten Mac möglich
npm run icon                            # erzeugt assets/icon.png, .ico und .icns neu
```

`.deb`/`.pacman` brauchen das Linux-Werkzeug `fpm`, das electron-builder unter Linux automatisch selbst lädt – unter Windows/macOS geht das nicht direkt, siehe Docker oder GitHub Actions unten.

### Mit Docker

```bash
docker compose run --rm build    # .deb/.pacman/.tar.gz, auch von Windows aus (Linux-Container)
docker compose up web -d         # Download-Seite unter http://localhost:8080
```

`web` hostet die Download-Seite aus dem lokalen `docs/`-Ordner (nicht Teil dieses Repos, siehe `.gitignore`) – nützlich, um sie selbst zu hosten, etwa auf einem NAS.

### Per GitHub Actions

`.github/workflows/release.yml` baut bei jedem `v*`-Tag auf echten Windows-, Linux- und macOS-Runnern und lädt die Pakete automatisch ins passende GitHub-Release hoch:

```bash
git tag v1.3.0 && git push origin v1.3.0
```

Aufbau: `src/main.js` (Fenster, Start der Programme, IPC), `src/store.js` (gespeicherte Liste), `src/downloads.js` + `src/download-manager.js` (Download-Verlauf, Fortschritt), `src/bubble/` (Download-Blase im Programmfenster), `src/preload.js` (Brücke), `src/renderer/` (Oberfläche), `tools/afterPack.js` (entfernt ungenutzte Sprachpakete/Renderer nach dem Bauen). Die Download-Seite (`docs/index.html`) liegt nur lokal und läuft über `docker compose up web`, siehe oben.
