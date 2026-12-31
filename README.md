<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>Every key, in one hand.</strong></p>
  <p>Passwords and two-step codes for Chrome, kept on your computer. It works with no account. Turn on the encrypted cloud copy only if you want it.</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="Latest release"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Platforms">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="License: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/">Website</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">Download</a> ·
    <a href="#features">Features</a> ·
    <a href="#installation">Installation</a> ·
    <a href="#building-from-source">Building from source</a> ·
    <a href="https://github.com/eyverode/clavero/issues">Issues</a>
  </p>

  <p><sub>English · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Clavero, a password manager for Chrome: every key, in one hand" width="100%">
</p>

## Why Clavero

Most password managers keep your vault on their servers and need an account to open it. Clavero keeps it on your computer, with nothing to sign up for and nothing to renew. If you want a way back when that computer is gone, you can turn on a copy that is encrypted before it leaves.

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| Price | **Free, no paid plan** | Free plan and paid Premium | Paid, with a 14-day trial |
| Account | **Optional**, Google or your email, only for the cloud copy | Required | Required |
| Where the vault is kept | **Your computer**, plus an encrypted copy if you turn it on | Its cloud, or a server you host | Its cloud |
| One-time codes (TOTP) | **Included** | With Premium | Included |
| Sync between computers | Optional | **Yes** | **Yes** |
| Phone app | No, a read-only website | **Yes** | **Yes** |
| Outside security audit | No | **Yes** | **Yes** |

<sub>Checked on 28 December 2026: Bitwarden [plans](https://bitwarden.com/help/password-manager-plans/) and [audits](https://bitwarden.com/help/is-bitwarden-audited/), 1Password [prices](https://1password.com/pricing/password-manager) and [assessments](https://support.1password.com/security-assessments/). If you need a phone app, Bitwarden has one and a free plan.</sub>

| What it does | Time |
| --- | --- |
| Fill a form that shows up late | **18 ms** |
| Save a login | **20 ms** |
| Open with 1,000 logins | **87 ms** |
| Unlock, slow on purpose to slow down guessing | 233 ms |

<sub>Measured in Chrome on Linux, on an idle laptop with a 1 GHz Core i5 and made-up logins, with version 1.2.0 of Hush, the former name of Clavero. Side by side, the two take the same to open.</sub>

## Table of contents

- [Why Clavero](#why-clavero)
- [Features](#features)
- [Demo](#demo)
- [Screenshots](#screenshots)
- [Installation](#installation)
- [Usage](#usage)
- [Security](#security)
- [Building from source](#building-from-source)
- [Notes](#notes)
- [Contributing](#contributing)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Star History](#star-history)

## Features

**Filling in**
- **Autofill:** fills logins on page load, in two-step forms too, from the in-page menu, the right-click menu or `Ctrl+Shift+L`. It picks the account of your first default user.
- **As you type:** completes the username or email and adds its password. For cards and identities, `Tab` fills the first suggestion.
- **Your details:** with one identity saved, forms that ask for your name, address, phone and the like fill in by themselves, also when their fields have no proper label. It adapts to each form: surnames together or apart, the date in one field or three, the phone with or without its code, cities that load after the state. Documents, your birth date and any card wait for your click.
- **The key in the field:** click a field about you and a small key appears in it. One click fills the whole form. If Clavero does not know a field, you choose what goes there and it remembers it for that site.
- **Quick finder:** `Ctrl+Shift+Y`, a few letters and `Enter`. The accounts of the page you are on come first, and the name completes as you type.
- **Passkeys at once:** when a site asks for your passkey, Clavero uses it without another window. If you have several, it shows them and goes with the usual one unless you pick another. When you create one, it suggests the account you are signed in with first. You can turn this off in Settings.
- **Passkeys in incognito:** signs in with your default user's passkey on sites that ask for one as they load, once per site. First turn on "Allow in Incognito" in `chrome://extensions`. With no passkey, it fills that account.

**Two-step codes**
- **Saved from the page:** when a site shows its QR code, Clavero offers to keep it. One click on **Guardar** reads it, adds it to the matching account and fills the six digits. It asks first if several accounts could match or if one already has a code.
- **In time:** a ring around the icon empties as the code runs out, and the next one shows up before you need it.
- **With no connection:** codes are worked out on your computer. The camera is never used.
- **Moving in:** from pictures of the QR codes in Google Authenticator's **Transfer accounts**, a picture of any setup QR code, or the key typed by hand.

**The cloud copy, if you turn it on**
- **Encrypted first:** the whole vault is locked on your computer and then uploaded to a hidden folder in **your own Google Drive**, inside your own space. Google cannot read it, and the author of Clavero cannot even see that it exists.
- **With your email instead:** one master password opens the account and encrypts the copy. Clavero sends a value worked out from it, never the password. That copy sits on Clavero's own server, which sees your email, the size and the dates, and cannot open it.
- **Still in testing at Google:** for now Google only lets accounts on Clavero’s test list turn on the Drive copy. An account with your email is open to everyone.
- **A way back:** on another computer, sign in with the same account and open the copy with your master password or your recovery code.
- **Several computers:** changes travel between them. If two of them edit the same item, Clavero asks and keeps both versions.
- **From a phone:** [claverokey.web.app](https://claverokey.web.app) shows your accounts and codes, read-only, and closes after two minutes without activity.

**Signing up**
- **One click:** on any password field, the list ends with **Generate and save password**. It fills password and confirmation, adds the username if empty, saves and offers **Undo**.
- **The next user in line:** on a sign-up form it writes your details and the first of your default users with no account on that site. If the first already has one, it takes the second, and so on. Login forms stay as they are.
- **Suggestions:** on a sign-up form with no saved accounts, it suggests your user and a password, and saves on submit. It can be turned off in Settings.
- **Generator:** passwords, passphrases and usernames. Reports weak, reused and `http` logins.

**The vault**
- **From the popup:** the key of the page you are on comes first, in large. Filter by type or favourites, copy a card's number, date or CVC in one click, and create, edit or delete without opening the vault.
- **More than passwords:** stores and uses passkeys, TOTP codes, cards, identities, notes and SSH keys.
- **Unlocking:** with a PIN, or with fingerprint or face where Chrome allows it (Windows Hello, Touch ID). After Chrome closes, the PIN needs the master password once first.
- **Moving in:** reads Bitwarden JSON (plain or password-protected) and CSV, plus Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane and Proton Pass.
- **Site icons:** read from Chrome's own store of the sites you have visited. Nothing is downloaded; a site with no icon there keeps its letter.

**Looks**
- **A key for each account:** its cut comes from the name of the account, never from the password, and the icon of the site sits in its eye. You spot an account before you read it.
- **Liquid Glass:** only in the navigation, in light and dark, and it goes solid if your system asks for less transparency.
- **Motion and sound:** notices and changes are animated and have sound. Sounds can be turned off in Settings; animations follow “reduce motion”.

## Demo

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>26 seconds. It starts muted: turn the sound on. With subtitles in nine languages, on [the website](https://eyver.top/clavero/#film).</sub>

## Screenshots

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="Locked: the large key and the field for the master password" width="100%"><br><sub>Locked: the large key and the field for the master password</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="The list: the key of this page in large, the rest below" width="100%"><br><sub>The list: the key of this page in large, the rest below</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="The codes, each with the time it has left" width="100%"><br><sub>The codes, each with the time it has left</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="The menu inside a field of a page" width="100%"><br><sub>The menu inside a field of a page</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Clavero offers to save a new login" width="100%"><br><sub>Clavero offers to save a new login</sub></td>
  </tr>
</table>

## Installation

Clavero is not in the Chrome Web Store, so new versions are installed by hand.

<details open>
<summary><b>Chrome, Edge, Brave and Chromium</b></summary>

1. Download [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip), always the latest version, and unzip it in a folder you will keep. Or clone the repository.
2. Open `chrome://extensions`, turn on Developer mode, choose **Load unpacked** and pick the folder (`extension/` if you cloned).
3. Clavero asks how you want to start: with **Google**, with **your email** or **only on this computer**. If your account already has a copy, it brings it back. If not, you create your master password there. Nobody can recover it for you, so keep it somewhere safe.
4. In Settings, enter your **default user** (`defaultUsers`). It ships empty.

</details>

<details>
<summary><b>A copy in a file on your computer</b> (optional)</summary>

To keep a copy in a file, open **Ajustes**, **Copias** and press **Guardar en Descargas**. Chrome asks once for permission and there is nothing to install, on Windows, macOS or Linux. The copy is `Clavero/clavero.json`, in your downloads folder, encrypted with your master password and updated with each change. To get it back, import it into Clavero or Bitwarden. If Chrome is set to ask where to save each file, turn that off first.

To keep it somewhere else, press **Elegir otra carpeta** and pick any folder, such as an external drive or Documents. Chrome may take that permission back when it closes; Clavero then shows a **Permitir** button. Choose **Allow on every visit** when Chrome offers it and it will not ask again. Brave hides this choice. To read a file that changes outside Clavero, on Linux and macOS clone the repository, run `./install.sh` (it needs [Rust](https://rustup.rs/)) and type the path in **Escribir una ruta exacta**.

| File | Behaviour |
| --- | --- |
| `.json` (Bitwarden) | Always the current copy of your vault, locked with your master password in Bitwarden's own format, so Bitwarden can open it too. Clavero writes every change to it. You can turn the encryption off; then anyone who opens the file can read it. |
| `.csv` | Read again when it changes. Clavero never writes to it. |
| `.hush` | Clavero's own encrypted vault, read and written. Clavero used to be called Hush, and the file keeps that ending so older copies still open. |

</details>

All the versions, with what is new in each one, are in [Releases](https://github.com/eyverode/clavero/releases). To check a download, compare it with `SHA256SUMS.txt`: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

To update, replace the files in the folder with the ones of the new ZIP and press reload in `chrome://extensions`. What you have saved stays.

## Usage

| To… | Do this |
| --- | --- |
| **Fill a login** | Open the page. If it does not fill, click the field or press `Ctrl+Shift+L`. |
| **Find an account** | `Ctrl+Shift+Y`, a few letters and `Enter`. |
| **Create an account** | Click the password field and choose **Generate and save password**. |
| **Fill a card or an identity** | Click the key in the field, or start typing and press `Tab`. |
| **Copy a card's number, date or CVC** | Open Clavero, choose **Tarjetas** and press the button on the card. |
| **Bring your passwords** | Export them from your current manager and import the file in Clavero. Then delete that file: it is plain text. |
| **Save a two-step code** | On the page with the QR code, press **Guardar** in Clavero's notice. If there is no notice, open Clavero, choose **Códigos** (codes) and press **+**. |
| **Turn on the cloud copy** | Press **Continuar con Google** or **Continuar con mi correo**, in Clavero's window or in **Ajustes**, and pick your account. Write the recovery code on paper. |
| **Get the vault back on another computer** | Install Clavero there and, on the first screen, sign in with the same account. |
| **Carry it with no cloud** | Take it in an encrypted `.hush` file. |

## Security

The vault is encrypted with AES-256-GCM. Its key comes from the master password through Argon2id (64 MiB, 3 passes) in Rust/WebAssembly. Pages only receive the one credential being filled, and only when the browser-reported origin matches.

The [manifest](extension/manifest.json) lists the only four outside addresses Chrome lets Clavero's pages and background process connect to. `www.googleapis.com` keeps the encrypted copy in your Drive. `identitytoolkit.googleapis.com`, `securetoken.googleapis.com` and `firestore.googleapis.com` serve the accounts with an email and the older copies made with Hush, the earlier name of Clavero. Clavero uses none of them while the copy is off.

The only permission it asks Google for is [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth): its own hidden folder, and no other file of yours.

The copy goes up encrypted with the same key as the vault. That key is also wrapped with the recovery code, which is shown once and never uploaded. Whoever gets into your Google account, or into Clavero's server, could download the encrypted copy and try master passwords on it, so choose a long one. The [privacy page](https://eyver.top/clavero/privacy/) says what is stored, who can see it and how to delete it.

## Building from source

The extension runs as it is in `extension/`. Its Rust parts are the encryption (WebAssembly) and the program that reads local files. You need the [Rust toolchain](https://rustup.rs/).

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

The QR reader, the Google sign-in and the read-only website are bundled from `cloud/`, with the project set in `cloud/config.json`. If its `projectId` and its `driveClient` are both empty, the build has no cloud and connects to nothing:

```sh
cd cloud && npm ci && npm run build
```

The unit tests need Node.js and nothing else:

```sh
node --test test/*.test.mjs
```

## Notes

- No phone app. The website is read-only and does not fill in other pages.
- Only time-based codes (TOTP and Steam). Text messages, push approvals and counter-based codes are not supported.
- The `.json` file holds your code keys too. If you turn its encryption off, they are there in plain text.
- No external security audit. The code is open, so anyone can review it.
- If you lose the master password and have no cloud copy with its recovery code, the vault is gone.
- Settings and the read-only website are in Spanish. The field menu is in Spanish and English.
- Sites with unusual forms may fail.

## Contributing

Found a bug, or a site where Clavero does not fill? [Open an issue](https://github.com/eyverode/clavero/issues) with the address of the page, never with your data. Pull requests are welcome. How to do it is in [Contributing](CONTRIBUTING.md). To report a vulnerability, follow the [security policy](SECURITY.md): in private, never in an issue.

## License

Clavero is licensed under [MIT](LICENSE).

## Acknowledgements

- The [Public Suffix List](https://publicsuffix.org) (MPL-2.0), to know which site each login belongs to.
- [jsQR](https://github.com/cozmo/jsQR), to read QR codes, and the [Firebase SDK](https://github.com/firebase/firebase-js-sdk), for the cloud copy, both under [Apache 2.0](extension/vendor/jsqr-LICENSE.txt).
- Familjen Grotesk, under the [OFL](extension/ui/clavero-font-OFL.txt).
- Film music: “Shiny Tech” by [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), shortened and mixed with voice and sound effects. Narration made with ElevenLabs.
- Product names belong to their owners, who have nothing to do with Clavero.

## Star History

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="Star History" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
