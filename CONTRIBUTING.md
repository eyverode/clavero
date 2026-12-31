# Contributing to Clavero

Thanks for helping out! Bug reports, ideas, fixes and translations are all welcome.

## Issues and questions

- **Bugs, ideas and questions:** [open an issue](https://github.com/eyverode/clavero/issues/new). For a bug, say what you did, what you expected and what happened, plus your browser and Clavero's version. If a site does not fill, the address of its sign-in page is what helps most.
- Search the [open issues](https://github.com/eyverode/clavero/issues) first: yours may already be there.
- **Vulnerabilities** do not go in an issue. Report them in private, as the [security policy](SECURITY.md) explains.
- English, Spanish and Chinese are all fine.

> [!WARNING]
> Never attach your vault, an export of your passwords or a picture with real accounts. Make up a login that shows the same problem.

## Before you start on code

- For anything small (a bug, a typo, a translation), go ahead and open a pull request.
- For anything large (a new feature, a new dependency, a change to how something works), open an issue first. That can save you work on something that might not fit.

## Building and checking

The extension has no build step: load `extension/` with **Load unpacked** and press reload in `chrome://extensions` after each change. [Building from source](README.md#building-from-source) explains the Rust parts, which you only need if you touch `rust/`.

The unit tests need Node.js 20 or later and nothing else. They have to pass:

```sh
node --test test/*.test.mjs
```

If you touch the codes, the cloud copy or `app/`, build and run the browser tests too. `CHROME` is the path of a Chromium that can load unpacked extensions:

```sh
cd cloud
npm ci && npm run build
CHROME=/path/to/chromium npm run test:browser
CHROME=/path/to/chromium npm run test:page
CHROME=/path/to/chromium npm run test:detect
CHROME=/path/to/chromium npm run test:identity
CHROME=/path/to/chromium npm run test:passkey
```

`npm run test:sync` needs the Firestore emulator on `127.0.0.1:8184`, with the project `demo-hush`. Never point a test at the real project. `npm run test:start` and `npm run test:mail` need the Auth emulator too, on `127.0.0.1:9197`. `npm run test:folder` needs neither.

Then try the change in Chrome with made-up logins, in light and dark.

| Folder | What is there |
| --- | --- |
| `extension/lib/` | Encryption, matching, import and export. No DOM and no `chrome.*` outside `source.js` and `passkey.js`, so the tests run in Node |
| `extension/bg/` | The background process: the only part that holds the open vault |
| `extension/content/` | What runs inside web pages: detecting forms, the menu and passkeys |
| `extension/popup/`, `options/`, `ui/` | The interface |
| `extension/cloud/` | The cloud copy: its page and the sync |
| `extension/vendor/` | jsQR and Firebase, bundled by `cloud/build.mjs`. Not edited by hand |
| `app/` | The read-only website |
| `cloud/` | Firebase rules and settings, the build and the browser tests |
| `site/` | The landing page. `node site/build.mjs` writes `docs/` |
| `rust/` | Argon2id for WebAssembly, and the program that reads the source file |

[CONTRACT.md](CONTRACT.md) describes the data, the messages and what each one may answer.

## Writing the change

- **No network unless the cloud copy is on,** and then only to the four Google addresses in the manifest's `connect-src`. Everything is encrypted before it leaves. A new address needs an issue first.
- **Plain ES modules, no build** for the extension's own code. The only packages are jsQR and Firebase, inside `extension/vendor/`.
- **Pages are not trusted.** A page's address comes from the browser (`sender.url`), never from the message, and a page only gets the one credential being filled.
- **The key of a two-step code never reaches the page.** The page's script only gets a name, a username and an identifier.
- **Vault data goes in as text,** never through `innerHTML`.
- **A new permission** in the manifest needs its reason in the pull request.
- **Text people see** is in Spanish in the popup and Settings, and in Spanish and English in the menu on web pages.
- **Tests help.** Anything in `lib/` is easier to review with a small test that fails if it breaks.

## Pull requests

- **One pull request, one change.** A fix and an unrelated cleanup are two pull requests.
- **Title:** what changes for the person using it, for example "Autofill: two-step forms fill again after going back". The same goes for commit messages, in English.
- **Description:** what was wrong or missing, what changed, what you checked and what you could not check. Add "Fixes #13" when it closes an issue, and a picture before and after for anything you can see.
- If it changes what the README says, change `README.md`, `README-ES.md` and `README-ZH.md`. If you do not speak one of them, say so and it will be translated.

## License

By contributing, you agree that your contribution is licensed under the project's [MIT](LICENSE) license.
