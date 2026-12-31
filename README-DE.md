<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>Alle Schlüssel in einer Hand.</strong></p>
  <p>Passwörter und Zwei-Faktor-Codes für Chrome, gespeichert auf deinem Computer. Funktioniert ohne Konto. Schalte die verschlüsselte Cloud-Kopie nur ein, wenn du sie willst.</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="Neueste Version"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Plattformen">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="Lizenz: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/">Website</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">Download</a> ·
    <a href="#funktionen">Funktionen</a> ·
    <a href="#installation">Installation</a> ·
    <a href="#aus-dem-quellcode-bauen">Aus dem Quellcode bauen</a> ·
    <a href="https://github.com/eyverode/clavero/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · Deutsch · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Clavero, ein Passwortmanager für Chrome: alle Schlüssel in einer Hand" width="100%">
</p>

## Warum Clavero

Die meisten Passwortmanager bewahren deinen Tresor auf ihren Servern auf und brauchen ein Konto, um ihn zu öffnen. Clavero bewahrt ihn auf deinem Computer auf, ohne Anmeldung und ohne Verlängerungen. Wenn du einen Weg zurück willst, falls dieser Computer weg ist, kannst du eine Kopie einschalten, die verschlüsselt wird, bevor sie ihn verlässt.

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| Preis | **Kostenlos, kein Bezahltarif** | Kostenloser Tarif und kostenpflichtiges Premium | Kostenpflichtig, mit 14 Tagen Testphase |
| Konto | **Optional**, Google oder deine E-Mail, nur für die Cloud-Kopie | Erforderlich | Erforderlich |
| Wo der Tresor liegt | **Dein Computer**, dazu eine verschlüsselte Kopie, wenn du sie einschaltest | Deren Cloud oder ein selbst gehosteter Server | Deren Cloud |
| Einmalcodes (TOTP) | **Enthalten** | Mit Premium | Enthalten |
| Synchronisierung zwischen Computern | Optional | **Ja** | **Ja** |
| Handy-App | Nein, eine Website nur zum Lesen | **Ja** | **Ja** |
| Externes Sicherheitsaudit | Nein | **Ja** | **Ja** |

<sub>Geprüft am 28. Dezember 2026: die [Tarife](https://bitwarden.com/help/password-manager-plans/) und [Audits](https://bitwarden.com/help/is-bitwarden-audited/) von Bitwarden sowie die [Preise](https://1password.com/pricing/password-manager) und [Prüfungen](https://support.1password.com/security-assessments/) von 1Password. Wenn du eine Handy-App brauchst: Bitwarden hat eine und dazu einen kostenlosen Tarif.</sub>

| Was passiert | Zeit |
| --- | --- |
| Ein spät erscheinendes Formular ausfüllen | **18 ms** |
| Eine Anmeldung speichern | **20 ms** |
| Mit 1.000 Anmeldungen öffnen | **87 ms** |
| Entsperren, absichtlich langsam, um das Erraten zu bremsen | 233 ms |

<sub>Gemessen in Chrome unter Linux, auf einem unbelasteten Laptop mit einem Core i5 mit 1 GHz und erfundenen Anmeldungen, mit Version 1.2.0 von Hush, dem früheren Namen von Clavero. Im direkten Vergleich brauchen beide zum Öffnen gleich lang.</sub>

## Inhaltsverzeichnis

- [Warum Clavero](#warum-clavero)
- [Funktionen](#funktionen)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Verwendung](#verwendung)
- [Sicherheit](#sicherheit)
- [Aus dem Quellcode bauen](#aus-dem-quellcode-bauen)
- [Hinweise](#hinweise)
- [Mitwirken](#mitwirken)
- [Lizenz](#lizenz)
- [Danksagungen](#danksagungen)
- [Sterne-Verlauf](#sterne-verlauf)

## Funktionen

**Ausfüllen**
- **Autofill:** füllt Anmeldungen beim Laden der Seite aus, auch in zweistufigen Formularen, über das Menü in der Seite, das Rechtsklickmenü oder `Ctrl+Shift+L`. Gewählt wird das Konto deines ersten Standardbenutzers.
- **Beim Tippen:** vervollständigt Benutzername oder E-Mail und ergänzt das zugehörige Passwort. Bei Karten und Identitäten füllt `Tab` den ersten Vorschlag aus.
- **Deine Angaben:** Ist eine Identität gespeichert, füllen sich Formulare, die nach Name, Adresse, Telefon und Ähnlichem fragen, von selbst aus, auch wenn ihre Felder nicht richtig beschriftet sind. Clavero passt sich an: Nachnamen zusammen oder getrennt, das Datum in einem oder drei Feldern, die Telefonnummer mit oder ohne Vorwahl, Städte, die erst nach dem Bundesland laden. Ausweise, dein Geburtsdatum und jede Karte warten auf deinen Klick.
- **Der Schlüssel im Feld:** Klick in ein Feld mit Angaben zu dir, und darin erscheint ein kleiner Schlüssel. Ein Klick füllt das ganze Formular aus. Kennt Clavero ein Feld nicht, wählst du, was hineingehört, und es merkt sich das für diese Website.
- **Schnellsuche:** `Ctrl+Shift+Y`, ein paar Buchstaben und `Enter`. Die Konten der geöffneten Seite stehen zuerst, und der Name ergänzt sich beim Tippen.
- **Passkeys sofort:** Fragt eine Website nach deinem Passkey, verwendet Clavero ihn ohne weiteres Fenster. Hast du mehrere, zeigt es sie und nimmt den üblichen, sofern du keinen anderen wählst. Beim Erstellen schlägt es zuerst das Konto vor, mit dem du angemeldet bist. In den Einstellungen abschaltbar.
- **Passkeys im Inkognitomodus:** meldet dich mit dem Passkey deines Standardbenutzers auf Websites an, die schon beim Laden danach fragen, einmal pro Website. Aktiviere zuerst „Im Inkognitomodus zulassen“ in `chrome://extensions`. Ohne Passkey wird dieses Konto ausgefüllt.

**Zwei-Faktor-Codes**
- **Von der Seite gespeichert:** Zeigt eine Website ihren QR-Code, bietet Clavero an, ihn zu behalten. Ein Klick auf **Guardar** liest ihn, fügt ihn dem passenden Konto hinzu und füllt die sechs Ziffern aus. Clavero fragt vorher nach, wenn mehrere Konten passen könnten oder eines schon einen Code hat.
- **Rechtzeitig:** Ein Ring um das Symbol leert sich, während der Code abläuft, und der nächste erscheint, bevor du ihn brauchst.
- **Ohne Verbindung:** Die Codes werden auf deinem Computer berechnet. Die Kamera wird nie benutzt.
- **Umziehen:** aus Bildern der QR-Codes von **Transfer accounts** in Google Authenticator, aus einem Bild eines beliebigen Einrichtungs-QR-Codes oder über den von Hand eingetippten Schlüssel.

**Die Cloud-Kopie, wenn du sie einschaltest**
- **Erst verschlüsselt:** Der gesamte Tresor wird auf deinem Computer verschlossen und dann in einen verborgenen Ordner in **deinem eigenen Google Drive** hochgeladen, innerhalb deines eigenen Speicherplatzes. Google kann ihn nicht lesen, und der Autor von Clavero kann nicht einmal sehen, dass er existiert.
- **Oder mit deiner E-Mail:** Ein einziges Master-Passwort öffnet das Konto und verschlüsselt die Kopie. Clavero sendet einen daraus berechneten Wert, nie das Passwort. Diese Kopie liegt auf dem Server von Clavero, der deine E-Mail, die Größe und die Daten der Änderungen sieht und sie nicht öffnen kann.
- **Bei Google noch im Test:** Vorerst lässt Google die Drive-Kopie nur für Konten auf der Testliste von Clavero zu. Ein Konto mit deiner E-Mail steht allen offen.
- **Ein Weg zurück:** Melde dich auf einem anderen Computer mit demselben Konto an und öffne die Kopie mit deinem Master-Passwort oder deinem Wiederherstellungscode.
- **Mehrere Computer:** Änderungen wandern zwischen ihnen. Bearbeiten zwei denselben Eintrag, fragt Clavero nach und behält beide Versionen.
- **Vom Handy aus:** [claverokey.web.app](https://claverokey.web.app) zeigt deine Konten und Codes nur zum Lesen und schließt sich nach zwei Minuten ohne Aktivität.

**Registrieren**
- **Ein Klick:** Bei jedem Passwortfeld endet die Liste mit **Generate and save password**. Das füllt Passwort und Bestätigung aus, ergänzt den Benutzernamen, wenn er leer ist, speichert und bietet **Undo** an.
- **Der nächste Benutzer in der Reihe:** In einem Registrierungsformular trägt Clavero deine Angaben ein und den ersten deiner Standardbenutzer ohne Konto auf dieser Website. Hat der erste schon eines, nimmt es den zweiten und so weiter. Anmeldeformulare bleiben, wie sie sind.
- **Vorschläge:** In einem Registrierungsformular ohne gespeicherte Konten schlägt Clavero deinen Benutzer und ein Passwort vor und speichert beim Absenden. In den Einstellungen abschaltbar.
- **Generator:** Passwörter, Passphrasen und Benutzernamen. Meldet schwache, wiederverwendete und `http`-Anmeldungen.

**Der Tresor**
- **Aus dem Popup:** Der Schlüssel der Seite, auf der du bist, steht groß an erster Stelle. Filtere nach Typ oder Favoriten, kopiere Nummer, Datum oder CVC einer Karte mit einem Klick und lege Einträge an, bearbeite oder lösche sie, ohne den Tresor zu öffnen.
- **Mehr als Passwörter:** speichert und nutzt Passkeys, TOTP-Codes, Karten, Identitäten, Notizen und SSH-Schlüssel.
- **Entsperren:** mit PIN oder mit Fingerabdruck oder Gesicht, wo Chrome das erlaubt (Windows Hello, Touch ID). Nachdem Chrome geschlossen wurde, verlangt die PIN zuerst einmal das Master-Passwort.
- **Umziehen:** liest Bitwarden-JSON (unverschlüsselt oder passwortgeschützt) und CSV sowie Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane und Proton Pass.
- **Website-Symbole:** aus Chromes eigenem Speicher der von dir besuchten Websites gelesen. Nichts wird heruntergeladen; eine Website ohne Symbol dort behält ihren Buchstaben.

**Aussehen**
- **Ein Schlüssel für jedes Konto:** Sein Zuschnitt ergibt sich aus dem Namen des Kontos, nie aus dem Passwort, und das Symbol der Website sitzt in seinem Auge. Du erkennst ein Konto, bevor du es liest.
- **Liquid Glass:** nur in der Navigation, hell und dunkel, und es wird undurchsichtig, wenn dein System weniger Transparenz verlangt.
- **Bewegung und Ton:** Hinweise und Änderungen sind animiert und haben Töne. Die Töne lassen sich in den Einstellungen abschalten; die Animationen folgen der Einstellung „Bewegung reduzieren“.

## Demo

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>26 Sekunden, auf Englisch. Startet stumm: Ton einschalten. Mit Untertiteln in neun Sprachen auf [der Website](https://eyver.top/clavero/#film).</sub>

## Screenshots

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="Gesperrt: der große Schlüssel und das Feld für das Master-Passwort" width="100%"><br><sub>Gesperrt: der große Schlüssel und das Feld für das Master-Passwort</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="Die Liste: der Schlüssel dieser Seite groß, darunter der Rest" width="100%"><br><sub>Die Liste: der Schlüssel dieser Seite groß, darunter der Rest</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="Die Codes, jeder mit der verbleibenden Zeit" width="100%"><br><sub>Die Codes, jeder mit der verbleibenden Zeit</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="Das Menü in einem Feld einer Seite" width="100%"><br><sub>Das Menü in einem Feld einer Seite</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Clavero bietet an, eine neue Anmeldung zu speichern" width="100%"><br><sub>Clavero bietet an, eine neue Anmeldung zu speichern</sub></td>
  </tr>
</table>

## Installation

Clavero ist nicht im Chrome Web Store, neue Versionen werden also von Hand installiert.

<details open>
<summary><b>Chrome, Edge, Brave und Chromium</b></summary>

1. Lade [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip) herunter, immer die neueste Version, und entpacke es in einen Ordner, den du behältst. Oder klone das Repository.
2. Öffne `chrome://extensions`, schalte den Entwicklermodus ein, wähle **Entpackte Erweiterung laden** und nimm den Ordner (`extension/`, wenn du geklont hast).
3. Clavero fragt, wie du anfangen willst: mit **Google**, mit **deiner E-Mail** oder **nur auf diesem Computer**. Hat dein Konto schon eine Kopie, holt Clavero sie zurück. Sonst legst du dort dein Master-Passwort fest. Niemand kann es für dich wiederherstellen, also bewahre es sicher auf.
4. Trage in den Einstellungen deinen **Standardbenutzer** (`defaultUsers`) ein. Er ist ab Werk leer.

</details>

<details>
<summary><b>Eine Kopie als Datei auf deinem Computer</b> (optional)</summary>

Für eine Kopie als Datei öffne **Ajustes**, **Copias** und klick auf **Guardar en Descargas**. Chrome fragt einmal um Erlaubnis, und es ist nichts zu installieren, weder unter Windows noch unter macOS oder Linux. Die Kopie ist `Clavero/clavero.json` in deinem Download-Ordner, mit deinem Master-Passwort verschlüsselt und bei jeder Änderung aktualisiert. Um sie zurückzuholen, importiere sie in Clavero oder Bitwarden. Wenn Chrome bei jeder Datei nach dem Speicherort fragt, schalte das vorher ab.

Für einen anderen Ort klick auf **Elegir otra carpeta** und wähle einen beliebigen Ordner, etwa ein externes Laufwerk oder Dokumente. Chrome kann diese Erlaubnis beim Schließen zurücknehmen; dann zeigt Clavero die Schaltfläche **Permitir**. Wähle **Bei jedem Besuch zulassen**, sobald Chrome es anbietet, dann wird nicht mehr gefragt. Brave blendet diese Auswahl aus. Um eine Datei zu lesen, die sich außerhalb von Clavero ändert, klone unter Linux und macOS das Repository, führe `./install.sh` aus (dafür braucht es [Rust](https://rustup.rs/)) und gib den Pfad unter **Escribir una ruta exacta** ein.

| Datei | Verhalten |
| --- | --- |
| `.json` (Bitwarden) | Immer die aktuelle Kopie deines Tresors, mit deinem Master-Passwort in Bitwardens eigenem Format verschlossen, sodass auch Bitwarden sie öffnen kann. Clavero schreibt jede Änderung hinein. Du kannst die Verschlüsselung abschalten; dann kann jeder, der die Datei öffnet, sie lesen. |
| `.csv` | Wird bei Änderungen neu gelesen. Clavero schreibt nie hinein. |
| `.hush` | Claveros eigener verschlüsselter Tresor, wird gelesen und geschrieben. Clavero hieß früher Hush, und die Datei behält diese Endung, damit sich ältere Kopien weiterhin öffnen lassen. |

</details>

Alle Versionen mit ihren jeweiligen Neuerungen stehen unter [Releases](https://github.com/eyverode/clavero/releases). Um einen Download zu prüfen, vergleiche ihn mit `SHA256SUMS.txt`: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

Zum Aktualisieren ersetze die Dateien im Ordner durch die des neuen ZIP und klick in `chrome://extensions` auf Neu laden. Was du gespeichert hast, bleibt.

## Verwendung

| Um … | Mach das |
| --- | --- |
| **eine Anmeldung auszufüllen** | Öffne die Seite. Füllt sie sich nicht aus, klick in das Feld oder drück `Ctrl+Shift+L`. |
| **ein Konto zu finden** | `Ctrl+Shift+Y`, ein paar Buchstaben und `Enter`. |
| **ein Konto anzulegen** | Klick in das Passwortfeld und wähle **Generate and save password**. |
| **eine Karte oder Identität auszufüllen** | Klick auf den Schlüssel im Feld, oder fang an zu tippen und drück `Tab`. |
| **Nummer, Datum oder CVC einer Karte zu kopieren** | Öffne Clavero, wähle **Tarjetas** und drück den Knopf an der Karte. |
| **deine Passwörter mitzubringen** | Exportiere sie aus deinem bisherigen Manager und importiere die Datei in Clavero. Lösch die Datei danach: Sie ist Klartext. |
| **einen Zwei-Faktor-Code zu speichern** | Drück auf der Seite mit dem QR-Code **Guardar** im Hinweis von Clavero. Kommt kein Hinweis, öffne Clavero, wähle **Códigos** (Codes) und drück **+**. |
| **die Cloud-Kopie einzuschalten** | Drück **Continuar con Google** oder **Continuar con mi correo**, im Fenster von Clavero oder unter **Ajustes**, und wähle dein Konto. Schreib den Wiederherstellungscode auf Papier. |
| **den Tresor auf einem anderen Computer zurückzuholen** | Installiere dort Clavero und melde dich auf dem ersten Bildschirm mit demselben Konto an. |
| **ihn ohne Cloud mitzunehmen** | Nimm ihn in einer verschlüsselten `.hush`-Datei mit. |

## Sicherheit

Der Tresor ist mit AES-256-GCM verschlüsselt. Sein Schlüssel wird mit Argon2id (64 MiB, 3 Durchläufe) in Rust/WebAssembly aus dem Master-Passwort abgeleitet. Seiten erhalten nur die eine Anmeldung, die gerade ausgefüllt wird, und nur, wenn der vom Browser gemeldete Ursprung übereinstimmt.

Das [Manifest](extension/manifest.json) führt die einzigen vier externen Adressen auf, mit denen Chrome die Seiten und den Hintergrundprozess von Clavero verbinden lässt. `www.googleapis.com` bewahrt die verschlüsselte Kopie in deinem Drive auf. `identitytoolkit.googleapis.com`, `securetoken.googleapis.com` und `firestore.googleapis.com` bedienen die Konten mit E-Mail und die älteren Kopien aus Hush, wie Clavero früher hieß. Clavero nutzt keine davon, solange die Kopie ausgeschaltet ist.

Die einzige Berechtigung, die es von Google verlangt, ist [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth): sein eigener verborgener Ordner und keine andere Datei von dir.

Die Kopie wird mit demselben Schlüssel wie der Tresor verschlüsselt hochgeladen. Dieser Schlüssel wird zusätzlich mit dem Wiederherstellungscode verpackt, der einmal angezeigt und nie hochgeladen wird. Wer in dein Google-Konto oder auf den Server von Clavero gelangt, könnte die verschlüsselte Kopie herunterladen und Master-Passwörter daran ausprobieren, wähle also ein langes. Die [Datenschutzseite](https://eyver.top/clavero/privacy/) sagt, was gespeichert wird, wer es sehen kann und wie man es löscht.

## Aus dem Quellcode bauen

Die Erweiterung läuft so, wie sie in `extension/` liegt. Ihre Rust-Teile sind die Verschlüsselung (WebAssembly) und das Programm, das lokale Dateien liest. Du brauchst die [Rust-Toolchain](https://rustup.rs/).

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

Der QR-Leser, die Google-Anmeldung und die Website nur zum Lesen werden aus `cloud/` gebündelt, mit dem in `cloud/config.json` eingestellten Projekt. Sind dort `projectId` und `driveClient` beide leer, hat der Build keine Cloud und verbindet sich mit nichts:

```sh
cd cloud && npm ci && npm run build
```

Die Unit-Tests brauchen Node.js und sonst nichts:

```sh
node --test test/*.test.mjs
```

## Hinweise

- Keine Handy-App. Die Website ist nur zum Lesen und füllt nichts auf anderen Seiten aus.
- Nur zeitbasierte Codes (TOTP und Steam). SMS, Push-Bestätigungen und zählerbasierte Codes werden nicht unterstützt.
- Die `.json`-Datei enthält auch deine Code-Schlüssel. Schaltest du ihre Verschlüsselung ab, stehen sie dort im Klartext.
- Kein externes Sicherheitsaudit. Der Code ist offen, jeder kann ihn prüfen.
- Wenn du das Master-Passwort verlierst und keine Cloud-Kopie mit ihrem Wiederherstellungscode hast, ist der Tresor weg.
- Die Einstellungen und die Website nur zum Lesen sind auf Spanisch. Das Feldmenü ist auf Spanisch und Englisch.
- Websites mit ungewöhnlichen Formularen können scheitern.

## Mitwirken

Du hast einen Fehler gefunden oder eine Website, auf der Clavero nicht ausfüllt? [Eröffne ein Issue](https://github.com/eyverode/clavero/issues) mit der Adresse der Seite, nie mit deinen Daten. Pull Requests sind willkommen. Wie das geht, steht in [Contributing](CONTRIBUTING.md). Um eine Sicherheitslücke zu melden, folge der [Sicherheitsrichtlinie](SECURITY.md): vertraulich, nie in einem Issue.

## Lizenz

Clavero steht unter der Lizenz [MIT](LICENSE).

## Danksagungen

- Die [Public Suffix List](https://publicsuffix.org) (MPL-2.0), um zu wissen, zu welcher Website jede Anmeldung gehört.
- [jsQR](https://github.com/cozmo/jsQR) zum Lesen von QR-Codes und das [Firebase SDK](https://github.com/firebase/firebase-js-sdk) für die Cloud-Kopie, beide unter [Apache 2.0](extension/vendor/jsqr-LICENSE.txt).
- Familjen Grotesk unter der [OFL](extension/ui/clavero-font-OFL.txt).
- Filmmusik: „Shiny Tech“ von [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), gekürzt und mit Stimme und Effekten gemischt. Sprecherstimme mit ElevenLabs erzeugt.
- Produktnamen gehören ihren Inhabern, die nichts mit Clavero zu tun haben.

## Sterne-Verlauf

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="Sterne-Verlauf" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
