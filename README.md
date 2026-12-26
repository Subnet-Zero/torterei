# Torterei Marienfeldt

Statische Webseite zur Präsentation selbstgebackener Torten.

## Technische Dokumentation

### Stack

| Komponente | Technologie |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (Flexbox, Grid, Custom Properties) |
| Skripte | keine |
| Build-Tools | keine |
| Abhängigkeiten | keine |

### Browserunterstützung

Alle modernen Browser (Chrome, Firefox, Safari, Edge) ab 2022. Kein IE-Support.

### Dateistruktur

```
torterei/
├── index.html              # Startseite
├── assets/
│   ├── css/
│   │   └── style.css       # Globales Stylesheet
│   └── images/             # Tortenfotos
├── README.md               # Diese Datei
└── CLAUDE.md               # Entwicklungshinweise für KI-Assistenten
```

### Lokal öffnen

Da kein JavaScript oder serverseitige Logik verwendet wird, genügt es, `index.html` direkt im Browser zu öffnen:

```
open index.html
```

Alternativ mit einem einfachen HTTP-Server (empfohlen für korrekte MIME-Types):

```bash
python3 -m http.server 8080
# http://localhost:8080
```

### Bilder

- Format: PNG
- Empfohlene Breite: 800–1200 px
- Namensschema: `torte-[name]-[nummer].jpg`
- Ablageort: `assets/images/`

### Deployment

Automatisiert per **GitHub Actions über SSH/rsync**: Bei jedem Push auf `main`
lädt der Workflow `.github/workflows/deploy.yml` alle Dateien auf den Webserver
hoch (`--delete` spiegelt auch Löschungen). `.git`, `.github`, `README.md` und
`CLAUDE.md` werden dabei ausgeschlossen.

Manuell auslösbar über den Reiter **Actions → Deploy per SSH → Run workflow**.

#### Benötigte GitHub Secrets

Unter **Settings → Secrets and variables → Actions → New repository secret**:

| Secret | Beschreibung | Beispiel |
|---|---|---|
| `SSH_HOST` | Servername oder IP | `web.beispiel.de` |
| `SSH_USER` | SSH-Benutzer | `torterei` |
| `SSH_PORT` | SSH-Port (optional, Standard `22`) | `22` |
| `SSH_PRIVATE_KEY` | Privater SSH-Schlüssel (kompletter Inhalt) | `-----BEGIN OPENSSH PRIVATE KEY----- …` |
| `DEPLOY_PATH` | Zielverzeichnis auf dem Server | `/var/www/torterei` |

#### Schlüsselpaar erzeugen

```bash
ssh-keygen -t ed25519 -f deploy_key -C "github-deploy-torterei" -N ""
```

- `deploy_key` (privat) → als Secret `SSH_PRIVATE_KEY` einfügen
- `deploy_key.pub` (öffentlich) → auf dem Server an `~/.ssh/authorized_keys`
  des Deploy-Benutzers anhängen

- **Domain**: Noch nicht registriert (Stand: Juni 2026)

### Logo

Gewählt wurde Variante **„Handschrift"** (`d-handschrift`): Schreibschrift
„Torterei", Herz als Trenner, „MARIENFELDT" in gesperrten Versalien. Sie
sitzt seit September 2026 als Inline-SVG im Seitenkopf (`.site-header__titel`)
aller drei Seiten und folgt über `currentColor` sowie die Klasse
`.site-header__logo-herz` (`fill: var(--farbe-akzent)`) automatisch dem
Hell/Dunkel-Schalter. Das SVG steht direkt im HTML statt per `<use>` auf eine
externe Datei zu verweisen – Browser blockieren externe SVG-Referenzen beim
direkten Öffnen per `file://`, das Inline-SVG funktioniert dagegen überall.

Unter `assets/logo/` liegen zusätzlich vier weitere, nicht verwendete
Vorschläge (`a-siegel`, `b-monogramm`, `c-anschnitt`, `e-etagentorte`) als
Referenz. Je Variante:

| Datei | Zweck |
|---|---|
| `avatar-[variante].svg` / `.png` | Quadratischer Avatar (1024 × 1024 px) für Instagram, Facebook, WhatsApp |
| `logo-[variante].svg` | Horizontales Web-Logo (Vorlage für den Inline-Einbau im Seitenkopf) |

Alle Schriften (Playfair Display, Cormorant Garamond, Great Vibes, Josefin
Sans – jeweils SIL Open Font License) sind in Pfade umgewandelt, die Logos
benötigen keine Webfonts.

Der Instagram-/Social-Media-Avatar liegt unter
`assets/logo/avatar-d-handschrift.png` (1024 × 1024 px, Terrakotta-Hintergrund,
für runde und eckige Profilbilder geeignet) sowie als `.svg` für größere
Formate wie Druck.

---

## Änderungshistorie

| Datum | Beschreibung |
|---|---|
| 2026-06-13 | Initiale Projektstruktur: index.html, style.css, CLAUDE.md, README.md |
| 2026-06-13 | Torten-Karten für Moana-Torte und Blaue Ombré-Torte eingepflegt; Bildplatzhalter durch echte `<img>`-Tags ersetzt |
| 2026-06-13 | Grüne Drip-Torte und Landschaftstorte hinzugefügt |
| 2026-06-13 | Elsa-Torte, Schokoladen-Drip-Torte, Regenbogen-Torte und Schmetterlings-Torte hinzugefügt |
| 2026-06-13 | Home-Assistant-Torte, Ohnezahn-Torte und Monster-Truck-Torte hinzugefügt — alle 11 Torten erfasst |
| 2026-06-13 | CSS-Lightbox mit Durchklick-Navigation hinzugefügt (kein JavaScript) |
| 2026-06-13 | Impressum (impressum.html) nach § 5 TMG erstellt |
| 2026-06-13 | Datenschutzerklärung (datenschutz.html) nach DSGVO erstellt |
| 2026-06-13 | Englische Version (en/index.html) und Sprachumschalter DE\|EN hinzugefügt |
| 2026-06-13 | Tote Lightbox-Verweise auf nicht vorhandene Bilder entfernt |
| 2026-06-13 | Social-Preview (Open Graph & Twitter Card) auf allen Seiten ergänzt |
| 2026-06-13 | SVG-Favicon (Torten-Motiv) hinzugefügt und auf allen Seiten verlinkt |
| 2026-06-13 | CSS aufgeräumt: leere Regelblöcke und veraltete Kommentare entfernt |
| 2026-07-11 | Automatisiertes Deployment per GitHub Actions über SSH/rsync eingerichtet (`.github/workflows/deploy.yml`); GitHub Pages abgelöst |
| 2026-08-26 | Texte angepasst: Überschrift „Meine bisherigen Torten" entfernt, Preishinweis im Kontaktbereich entfernt, „kleinsten" aus dem Galerie-Intro gestrichen, Handynummer im Impressum entfernt |
| 2026-07-11 | Tortenbestand aus der Kundendatenbank deployt (12 Torten) |
| 2026-07-11 | Tortenbestand aus der Kundendatenbank deployt (12 Torten) |
| 2026-07-11 | Karten-Struktur dokumentiert: Torten-Name ist nicht mehr optional (immer vorhanden), Anlass und „Überreicht am" bleiben optional |
| 2026-07-12 | Tortenbestand aus der Kundendatenbank deployt (10 Torten) |
| 2026-07-12 | Tortenbestand aus der Kundendatenbank deployt (10 Torten) |
| 2026-07-16 | Tortenbestand aus der Kundendatenbank deployt (10 Torten) |
| 2026-07-16 | Tortenbestand aus der Kundendatenbank deployt (11 Torten) |
| 2026-07-16 | Lightbox-Schließen springt nicht mehr an den Seitenanfang: Karten haben nun `id`s, Schließen-Links zeigen auf die jeweilige Karte statt auf `#torten` |
| 2026-07-17 | Behutsames Redesign: wärmere, entsättigte Palette, Unterstrich-Balken unter Überschriften entfernt, linksbündigere Ausrichtung, entschärfte Navigation und Kontakt-Panel; Galerie als Masonry-Wand (`column-count`) mit natürlichen Foto-Proportionen statt hartem 4:3-Beschnitt |
| 2026-07-21 | Tortenbestand aus der Kundendatenbank deployt (12 Torten) |
| 2026-08-05 | Tortenbestand aus der Kundendatenbank deployt (12 Torten) |
| 2026-08-26 | Tortenbestand aus der Kundendatenbank deployt (17 Torten) |
| 2026-08-26 | Tortenbestand aus der Kundendatenbank deployt (17 Torten) |
| 2026-08-26 | Lightbox-Schließen springt nicht mehr zur Galerie-Überschrift: Schließen-Links (Overlay und ✕) zeigen auf `#!` statt `#torten` — der Fix vom 16.07. war durch den Kundendatenbank-Deploy überschrieben worden; der Deploy-Generator muss ebenfalls `#!` ausgeben |
| 2026-08-26 | Lightbox lässt sich mit der Escape-Taste schließen (`assets/js/theme.js`; funktioniert unabhängig vom Kundendatenbank-Deploy) |
| 2026-09-06 | Tortenbestand aus der Kundendatenbank deployt (21 Torten) |
| 2026-09-08 | Fünf Logo-Vorschläge (Siegel, Monogramm, Anschnitt, Handschrift, Etagentorte) als Avatar-SVG/PNG und Web-Logo-SVG unter `assets/logo/` abgelegt; noch nicht in den Seitenkopf eingebaut |
| 2026-09-08 | Logo-Variante „Handschrift" gewählt und als Inline-SVG in den Seitenkopf aller drei Seiten eingebaut (folgt dem Hell/Dunkel-Schalter); veraltete `.site-header__trenner`-Regel entfernt |
| 2026-09-20 | Tortenbestand aus der Kundendatenbank deployt (21 Torten) |
| 2026-10-01 | Tortenbestand aus der Kundendatenbank deployt (22 Torten) |
| 2026-10-07 | Tortenbestand aus der Kundendatenbank deployt (23 Torten) |
| 2026-10-08 | Tortenbestand aus der Kundendatenbank deployt (23 Torten) |
| 2026-11-16 | Tortenbestand aus der Kundendatenbank deployt (25 Torten) |
| 2026-11-16 | Tortenbestand aus der Kundendatenbank deployt (25 Torten) |
| 2026-11-21 | Tortenbestand aus der Kundendatenbank deployt (26 Torten) |
| 2026-11-21 | Tortenbestand aus der Kundendatenbank deployt (27 Torten) |
| 2026-11-24 | Tortenbestand aus der Kundendatenbank deployt (27 Torten) |
| 2026-11-29 | Tortenbestand aus der Kundendatenbank deployt (27 Torten) |
| 2026-11-29 | Hell/Dunkel-Schalter entfernt, die Seite folgt immer der Systemeinstellung (`theme.js` löscht eine früher gespeicherte Wahl und behält nur die Escape-Taste der Lightbox); eigener Abschnitt „Folg mir auf Instagram“ nach „Über mich“ und Link in der Fußzeile aller drei Seiten; Kasten „Deine Wunschtorte“ im selben Stil (mittig, Symbol oben, ohne Randbalken); „Über mich“ mittig mit dem Herz aus dem Logo als Symbol, Satz dazu in der Datenschutzerklärung |
| 2026-11-29 | Galerie als gleichmäßiges Raster (CSS Grid) statt Masonry: Fotos einheitlich 4:5 beschnitten, Reihenfolge läuft zeilenweise (Masonry hatte spaltenweise sortiert), auf dem Handy bleibt es bei einer Spalte mit unbeschnittenen Fotos (zwei Spalten machten die langen Beschreibungen zu schmalen Textwänden). Kartenstil sonst unverändert; nur `style.css`, das Karten-Markup aus der Kundendatenbank bleibt gleich |
| 2026-12-26 | Tortenbestand aus der Kundendatenbank deployt (30 Torten) |
