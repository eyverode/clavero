# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| [Latest release](https://github.com/eyverode/clavero/releases/latest) | Yes |
| Anything older | No |

Clavero is installed by hand, so it does not update itself: get the [latest release](https://github.com/eyverode/clavero/releases/latest) before you report.

## Reporting a Vulnerability

Please don't report security vulnerabilities through public GitHub issues or pull requests.

Instead, report them through GitHub's [private vulnerability reporting](https://github.com/eyverode/clavero/security/advisories/new). You can find out more about the process [here](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

Say which version you used, the steps to repeat it and what someone could get from it. Use a made-up vault: never send your own, or anyone's real passwords.

You should get a reply within 7 days. If the vulnerability is accepted, a fix will be released and a security advisory published, crediting you unless you ask not to be. If it's declined, you'll be told why.

Please don't disclose the vulnerability publicly until a fix has been released.

## What counts

- A web page or a frame that gets a login, a card, a code or a passkey that is not for it, or without the click it needs. A passkey may be used without a click only on its own site, once until Chrome closes, with two seconds on screen to stop it.
- A way to open the vault or its cloud copy, or to learn something of what is inside, without the master password or the recovery code.
- One account reading, changing or deleting the cloud copy of another.
- The master password, or the vault key, reaching the server of an account with an email. It should only get a value worked out from the password with Argon2id and its own salt.
- With **Usar solo en este equipo** chosen and no account added later, Clavero connecting to any address.
- An older or altered cloud copy that Clavero accepts over the newer one it has already seen on that computer.
- A page that gets the key of a two-step code, makes Clavero save one without a real click, or gets one stored in an account of another site.
- A way around the PIN, its limit of 5 tries or the lock.
- Any connection from Clavero to an outside address while the cloud copy is off, or, with it on, to one that is not in the `connect-src` of the [manifest](extension/manifest.json).
- Clavero asking Google for more than [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth), or its access token leaving Clavero for anywhere but `www.googleapis.com`.
- The read-only website for copies made with Hush ([claverokey.web.app](https://claverokey.web.app)) sending decrypted data anywhere, or keeping it after the session closes.
- The program that reads local files (`hush-host`) touching a file that is not `.json`, `.csv` or `.hush`, or answering another extension.
- Code that runs in Clavero because of what a page, an imported file or a vault carries.

## What doesn't

- A computer that is already under someone else's control, or an unlocked vault in front of another person.
- A `.csv` file, or a `.json` copy whose encryption you turned off, that someone reads from your disk. The `.json` copy is encrypted with your master password unless you turn that off (PBKDF2 with 600,000 rounds, the format Bitwarden opens). When Clavero encrypts a file that was in plain text, traces of the old one may stay on the disk or in other copies of that folder.
- For an account with an email, or a copy made with Hush, both kept in Firebase: seeing the size of the copy, the date of each change or the email of its account, for someone who runs that project. Copies in Google Drive show the author nothing. The [privacy page](https://eyver.top/clavero/privacy/) says so.
- Somebody who is already in your Google account, or in the Firebase project, downloading or deleting the encrypted copy. They still need the master password or the recovery code to open it.
- The `apiKey` and the `driveClient` in `cloud/config.json`. They name the Google projects and are public by design. The [rules](cloud/firestore.rules) protect the copies in Firebase, and Google only gives a Drive token to this extension, after the person says yes.
- A weak master password. Argon2id slows guessing down; it does not make it impossible.
- A form that does not fill, or fills badly on its own site. That is a [normal bug](https://github.com/eyverode/clavero/issues/new).

Clavero has not had an outside security audit. The [Security](README.md#security) section of the README says how the vault is encrypted.
