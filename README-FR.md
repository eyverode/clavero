<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>Toutes les clés, dans une seule main.</strong></p>
  <p>Mots de passe et codes à deux facteurs pour Chrome, conservés sur votre ordinateur. Il fonctionne sans compte. N’activez la copie chiffrée dans le cloud que si vous la souhaitez.</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="Dernière version"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Plateformes">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="Licence : MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/">Site web</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">Télécharger</a> ·
    <a href="#fonctionnalités">Fonctionnalités</a> ·
    <a href="#installation">Installation</a> ·
    <a href="#compiler-depuis-les-sources">Compiler depuis les sources</a> ·
    <a href="https://github.com/eyverode/clavero/issues">Tickets</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · français · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Clavero, un gestionnaire de mots de passe pour Chrome : toutes les clés, dans une seule main" width="100%">
</p>

## Pourquoi Clavero

La plupart des gestionnaires de mots de passe gardent votre coffre sur leurs serveurs et exigent un compte pour l’ouvrir. Clavero le garde sur votre ordinateur, sans inscription et sans rien à renouveler. Si vous voulez pouvoir le récupérer quand cet ordinateur n’est plus là, vous pouvez activer une copie qui est chiffrée avant de quitter votre machine.

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| Prix | **Gratuit, sans formule payante** | Formule gratuite et Premium payant | Payant, avec un essai de 14 jours |
| Compte | **Facultatif**, Google ou votre e-mail, uniquement pour la copie cloud | Obligatoire | Obligatoire |
| Où le coffre est conservé | **Votre ordinateur**, plus une copie chiffrée si vous l’activez | Son cloud, ou un serveur que vous hébergez | Son cloud |
| Codes à usage unique (TOTP) | **Inclus** | Avec Premium | Inclus |
| Synchronisation entre ordinateurs | Facultative | **Oui** | **Oui** |
| Application mobile | Non, un site en lecture seule | **Oui** | **Oui** |
| Audit de sécurité externe | Non | **Oui** | **Oui** |

<sub>Vérifié le 28 décembre 2026 : [formules](https://bitwarden.com/help/password-manager-plans/) et [audits](https://bitwarden.com/help/is-bitwarden-audited/) de Bitwarden, [tarifs](https://1password.com/pricing/password-manager) et [évaluations](https://support.1password.com/security-assessments/) de 1Password. S’il vous faut une application mobile, Bitwarden en a une et propose une formule gratuite.</sub>

| Ce qu’il fait | Temps |
| --- | --- |
| Remplir un formulaire qui apparaît tardivement | **18 ms** |
| Enregistrer un identifiant | **20 ms** |
| Ouvrir avec 1 000 identifiants | **87 ms** |
| Déverrouiller, volontairement lent pour freiner les tentatives | 233 ms |

<sub>Mesuré dans Chrome sous Linux, sur un ordinateur portable au repos avec un Core i5 à 1 GHz et des identifiants inventés, avec la version 1.2.0 de Hush, l’ancien nom de Clavero. Côte à côte, les deux mettent le même temps à s’ouvrir.</sub>

## Sommaire

- [Pourquoi Clavero](#pourquoi-clavero)
- [Fonctionnalités](#fonctionnalités)
- [Démo](#démo)
- [Captures d’écran](#captures-décran)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Sécurité](#sécurité)
- [Compiler depuis les sources](#compiler-depuis-les-sources)
- [Remarques](#remarques)
- [Contribuer](#contribuer)
- [Licence](#licence)
- [Remerciements](#remerciements)
- [Historique des étoiles](#historique-des-étoiles)

## Fonctionnalités

**Remplissage**
- **Remplissage automatique :** remplit les identifiants au chargement de la page, y compris dans les formulaires en deux étapes, depuis le menu dans la page, le menu du clic droit ou `Ctrl+Shift+L`. Il choisit le compte de votre premier utilisateur par défaut.
- **Pendant la frappe :** complète le nom d’utilisateur ou l’e-mail et ajoute son mot de passe. Pour les cartes et les identités, `Tab` insère la première suggestion.
- **Vos informations :** avec une seule identité enregistrée, les formulaires qui demandent votre nom, votre adresse, votre téléphone et autres se remplissent tout seuls, même quand leurs champs sont mal étiquetés. Clavero s’adapte à chacun : noms de famille ensemble ou séparés, date en un champ ou en trois, téléphone avec ou sans indicatif, villes qui se chargent après la région. Les pièces d’identité, votre date de naissance et toute carte attendent votre clic.
- **La clé dans le champ :** cliquez dans un champ qui vous concerne et une petite clé y apparaît. Un clic remplit tout le formulaire. Si Clavero ne connaît pas un champ, vous choisissez ce qui y va et il s’en souvient pour ce site.
- **Recherche rapide :** `Ctrl+Shift+Y`, quelques lettres et `Enter`. Les comptes de la page ouverte passent en premier, et le nom se complète pendant que vous tapez.
- **Passkeys sans attendre :** quand un site demande votre passkey, Clavero l’utilise sans ouvrir d’autre fenêtre. Si vous en avez plusieurs, il les affiche et prend l’habituelle, sauf si vous en choisissez une autre. À la création, il propose d’abord le compte avec lequel vous êtes connecté. Désactivable dans les réglages.
- **Passkeys en navigation privée :** vous connecte avec la passkey de votre utilisateur par défaut sur les sites qui en demandent une au chargement, une fois par site. Activez d’abord « Autoriser en navigation privée » dans `chrome://extensions`. Sans passkey, il remplit ce compte.

**Codes à deux facteurs**
- **Enregistrés depuis la page :** quand un site affiche son code QR, Clavero propose de le conserver. Un clic sur **Guardar** le lit, l’ajoute au compte correspondant et saisit les six chiffres. Il demande d’abord si plusieurs comptes peuvent convenir ou si l’un d’eux a déjà un code.
- **À temps :** un anneau autour de l’icône se vide à mesure que le code expire, et le suivant apparaît avant que vous en ayez besoin.
- **Sans connexion :** les codes sont calculés sur votre ordinateur. La caméra n’est jamais utilisée.
- **Migration :** à partir d’images des codes QR de **Transférer des comptes** dans Google Authenticator, d’une image de n’importe quel code QR de configuration, ou de la clé saisie à la main.

**La copie cloud, si vous l’activez**
- **D’abord chiffrée :** le coffre entier est verrouillé sur votre ordinateur, puis envoyé dans un dossier masqué de **votre propre Google Drive**, dans votre propre espace. Google ne peut pas le lire, et l’auteur de Clavero ne peut même pas voir qu’il existe.
- **Ou avec votre e-mail :** un seul mot de passe principal ouvre le compte et chiffre la copie. Clavero envoie une valeur calculée à partir de lui, jamais le mot de passe. Cette copie se trouve sur le serveur de Clavero, qui voit votre e-mail, la taille et les dates, et ne peut pas l’ouvrir.
- **Encore en test chez Google :** pour l’instant, Google n’autorise la copie Drive qu’aux comptes de la liste de test de Clavero. Le compte avec votre e-mail est ouvert à tous.
- **Un moyen de revenir :** sur un autre ordinateur, connectez-vous avec le même compte et ouvrez la copie avec votre mot de passe principal ou votre code de récupération.
- **Plusieurs ordinateurs :** les modifications circulent entre eux. Si deux d’entre eux modifient le même élément, Clavero vous pose la question et garde les deux versions.
- **Depuis un téléphone :** [claverokey.web.app](https://claverokey.web.app) affiche vos comptes et vos codes, en lecture seule, et se ferme après deux minutes d’inactivité.

**Inscription**
- **Un clic :** dans tout champ de mot de passe, la liste se termine par **Generate and save password**. Il remplit le mot de passe et sa confirmation, ajoute le nom d’utilisateur s’il est vide, enregistre et propose **Undo**.
- **L’utilisateur suivant :** dans un formulaire d’inscription, il écrit vos informations et le premier de vos utilisateurs par défaut qui n’a pas de compte sur ce site. Si le premier en a déjà un, il prend le deuxième, et ainsi de suite. Les formulaires de connexion restent tels quels.
- **Suggestions :** dans un formulaire d’inscription sans compte enregistré, il suggère votre utilisateur et un mot de passe, et enregistre à l’envoi. Désactivable dans les Settings.
- **Générateur :** mots de passe, phrases de passe et noms d’utilisateur. Signale les identifiants faibles, réutilisés et en `http`.

**Le coffre**
- **Depuis la fenêtre contextuelle :** la clé de la page où vous êtes vient en premier, en grand. Filtrez par type ou par favoris, copiez le numéro, la date ou le CVC d’une carte en un clic, et créez, modifiez ou supprimez sans ouvrir le coffre.
- **Plus que des mots de passe :** enregistre et utilise passkeys, codes TOTP, cartes, identités, notes et clés SSH.
- **Déverrouillage :** avec un code PIN, ou avec l’empreinte ou le visage là où Chrome le permet (Windows Hello, Touch ID). Après la fermeture de Chrome, le PIN demande d’abord le mot de passe principal une fois.
- **Migration :** lit le JSON de Bitwarden (en clair ou protégé par mot de passe) et le CSV, ainsi que Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane et Proton Pass.
- **Icônes des sites :** lues dans la base de Chrome des sites que vous avez visités. Rien n’est téléchargé ; un site sans icône y garde sa lettre.

**Apparence**
- **Une clé pour chaque compte :** sa découpe vient du nom du compte, jamais du mot de passe, et l’icône du site se loge dans son anneau. Vous repérez un compte avant de l’avoir lu.
- **Liquid Glass :** uniquement dans la navigation, en clair et en sombre, et il devient opaque si votre système demande moins de transparence.
- **Animations et sons :** les notifications et les changements sont animés et sonores. Les sons se désactivent dans les Settings ; les animations respectent « réduire les animations ».

## Démo

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>26 secondes, en anglais. La vidéo démarre sans le son : activez-le. Avec des sous-titres en neuf langues sur [le site](https://eyver.top/clavero/#film).</sub>

## Captures d’écran

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="Verrouillé : la grande clé et le champ du mot de passe principal" width="100%"><br><sub>Verrouillé : la grande clé et le champ du mot de passe principal</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="La liste : la clé de cette page en grand, le reste en dessous" width="100%"><br><sub>La liste : la clé de cette page en grand, le reste en dessous</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="Les codes, chacun avec le temps qui lui reste" width="100%"><br><sub>Les codes, chacun avec le temps qui lui reste</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="Le menu dans un champ d’une page" width="100%"><br><sub>Le menu dans un champ d’une page</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Clavero propose d’enregistrer un nouvel identifiant" width="100%"><br><sub>Clavero propose d’enregistrer un nouvel identifiant</sub></td>
  </tr>
</table>

## Installation

Clavero n’est pas sur le Chrome Web Store : les nouvelles versions s’installent à la main.

<details open>
<summary><b>Chrome, Edge, Brave et Chromium</b></summary>

1. Téléchargez [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip), toujours la dernière version, et décompressez-le dans un dossier que vous garderez. Ou clonez le dépôt.
2. Ouvrez `chrome://extensions`, activez le Mode développeur, choisissez **Charger l’extension non empaquetée** et sélectionnez le dossier (`extension/` si vous avez cloné).
3. Clavero demande comment commencer : avec **Google**, avec **votre e-mail** ou **seulement sur cet ordinateur**. Si votre compte a déjà une copie, il la rapporte. Sinon, vous y créez votre mot de passe principal. Personne ne peut le récupérer pour vous : conservez-le en lieu sûr.
4. Dans les Settings, saisissez votre **utilisateur par défaut** (`defaultUsers`). Il est vide à l’installation.

</details>

<details>
<summary><b>Une copie dans un fichier sur votre ordinateur</b> (facultatif)</summary>

Pour garder une copie dans un fichier, ouvrez **Ajustes**, **Copias** et cliquez sur **Guardar en Descargas**. Chrome demande l’autorisation une seule fois et il n’y a rien à installer, sous Windows, macOS ou Linux. La copie est `Clavero/clavero.json`, dans votre dossier de téléchargements, chiffrée avec votre mot de passe principal et mise à jour à chaque modification. Pour la récupérer, importez-la dans Clavero ou Bitwarden. Si Chrome est réglé pour demander où enregistrer chaque fichier, désactivez d’abord cette option.

Pour la garder ailleurs, cliquez sur **Elegir otra carpeta** et choisissez le dossier voulu, comme un disque externe ou Documents. Chrome peut retirer cette autorisation à sa fermeture ; Clavero affiche alors un bouton **Permitir**. Choisissez **Autoriser à chaque visite** quand Chrome le propose et il ne demandera plus. Brave masque ce choix. Pour lire un fichier qui change hors de Clavero, sous Linux et macOS, clonez le dépôt, lancez `./install.sh` (il nécessite [Rust](https://rustup.rs/)) et saisissez le chemin dans **Escribir una ruta exacta**.

| Fichier | Comportement |
| --- | --- |
| `.json` (Bitwarden) | Toujours la copie à jour de votre coffre, verrouillée avec votre mot de passe principal au format de Bitwarden, qui peut donc l’ouvrir aussi. Clavero y écrit chaque modification. Vous pouvez désactiver le chiffrement ; toute personne qui ouvre le fichier peut alors le lire. |
| `.csv` | Relu lorsqu’il change. Clavero n’y écrit jamais. |
| `.hush` | Le coffre chiffré propre à Clavero, lu et écrit. Clavero s’appelait Hush, et le fichier garde cette extension pour que les anciennes copies s’ouvrent toujours. |

</details>

Toutes les versions, avec les nouveautés de chacune, sont dans les [Releases](https://github.com/eyverode/clavero/releases). Pour vérifier un téléchargement, comparez-le avec `SHA256SUMS.txt` : `sha256sum --check --ignore-missing SHA256SUMS.txt`.

Pour mettre à jour, remplacez les fichiers du dossier par ceux du nouveau ZIP et cliquez sur le bouton d’actualisation dans `chrome://extensions`. Ce que vous avez enregistré reste.

## Utilisation

| Pour… | Faites ceci |
| --- | --- |
| **Remplir un identifiant** | Ouvrez la page. Si rien ne se remplit, cliquez dans le champ ou appuyez sur `Ctrl+Shift+L`. |
| **Trouver un compte** | `Ctrl+Shift+Y`, quelques lettres et `Enter`. |
| **Créer un compte** | Cliquez dans le champ du mot de passe et choisissez **Generate and save password**. |
| **Remplir une carte ou une identité** | Cliquez sur la clé du champ, ou commencez à taper et appuyez sur `Tab`. |
| **Copier le numéro, la date ou le CVC d’une carte** | Ouvrez Clavero, choisissez **Tarjetas** et appuyez sur le bouton de la carte. |
| **Apporter vos mots de passe** | Exportez-les depuis votre gestionnaire actuel et importez le fichier dans Clavero. Supprimez ensuite ce fichier : il est en texte clair. |
| **Enregistrer un code à deux facteurs** | Sur la page du code QR, cliquez sur **Guardar** dans la notification de Clavero. S’il n’y en a pas, ouvrez Clavero, choisissez **Códigos** (codes) et appuyez sur **+**. |
| **Activer la copie cloud** | Cliquez sur **Continuar con Google** ou **Continuar con mi correo**, dans la fenêtre de Clavero ou dans **Ajustes**, et choisissez votre compte. Notez le code de récupération sur papier. |
| **Retrouver le coffre sur un autre ordinateur** | Installez-y Clavero et, sur le premier écran, connectez-vous avec le même compte. |
| **L’emporter sans cloud** | Prenez-le dans un fichier `.hush` chiffré. |

## Sécurité

Le coffre est chiffré avec AES-256-GCM. Sa clé est dérivée du mot de passe principal par Argon2id (64 Mio, 3 passes) en Rust/WebAssembly. Les pages ne reçoivent que l’identifiant en cours de remplissage, et seulement quand l’origine indiquée par le navigateur correspond.

Le [manifeste](extension/manifest.json) énumère les quatre seules adresses externes auxquelles Chrome laisse les pages et le processus d’arrière-plan de Clavero se connecter. `www.googleapis.com` conserve la copie chiffrée dans votre Drive. `identitytoolkit.googleapis.com`, `securetoken.googleapis.com` et `firestore.googleapis.com` servent les comptes avec e-mail et les anciennes copies faites avec Hush, l’ancien nom de Clavero. Clavero n’en utilise aucune tant que la copie est désactivée.

La seule autorisation qu’il demande à Google est [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) : son propre dossier masqué, et aucun autre de vos fichiers.

La copie est envoyée chiffrée avec la même clé que le coffre. Cette clé est aussi enveloppée avec le code de récupération, affiché une seule fois et jamais envoyé. Quiconque accède à votre compte Google, ou au serveur de Clavero, pourrait télécharger la copie chiffrée et y essayer des mots de passe principaux : choisissez-en un long. La [page de confidentialité](https://eyver.top/clavero/privacy/) indique ce qui est stocké, qui peut le voir et comment le supprimer.

## Compiler depuis les sources

L’extension s’exécute telle quelle depuis `extension/`. Ses parties en Rust sont le chiffrement (WebAssembly) et le programme qui lit les fichiers locaux. Il vous faut la [chaîne d’outils Rust](https://rustup.rs/).

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

Le lecteur de QR, la connexion Google et le site en lecture seule sont assemblés depuis `cloud/`, avec le projet défini dans `cloud/config.json`. Si son `projectId` et son `driveClient` sont tous deux vides, le build n’a pas de cloud et ne se connecte à rien :

```sh
cd cloud && npm ci && npm run build
```

Les tests unitaires ne nécessitent que Node.js :

```sh
node --test test/*.test.mjs
```

## Remarques

- Pas d’application mobile. Le site web est en lecture seule et ne remplit pas d’autres pages.
- Uniquement des codes basés sur le temps (TOTP et Steam). Les SMS, les validations push et les codes à compteur ne sont pas pris en charge.
- Le fichier `.json` contient aussi les clés de vos codes. Si vous désactivez son chiffrement, elles y sont en texte clair.
- Aucun audit de sécurité externe. Le code est ouvert : chacun peut l’examiner.
- Si vous perdez le mot de passe principal et n’avez pas de copie cloud avec son code de récupération, le coffre est perdu.
- Les Settings et le site en lecture seule sont en espagnol. Le menu des champs est en espagnol et en anglais.
- Les sites aux formulaires inhabituels peuvent échouer.

## Contribuer

Vous avez trouvé un bug, ou un site que Clavero ne remplit pas ? [Ouvrez un ticket](https://github.com/eyverode/clavero/issues) avec l’adresse de la page, jamais avec vos données. Les pull requests sont les bienvenues. La marche à suivre est dans le [guide de contribution](CONTRIBUTING.md). Pour signaler une vulnérabilité, suivez la [politique de sécurité](SECURITY.md) : en privé, jamais dans un ticket.

## Licence

Clavero est distribué sous licence [MIT](LICENSE).

## Remerciements

- La [Public Suffix List](https://publicsuffix.org) (MPL-2.0), pour savoir à quel site appartient chaque identifiant.
- [jsQR](https://github.com/cozmo/jsQR), pour lire les codes QR, et le [SDK Firebase](https://github.com/firebase/firebase-js-sdk), pour la copie cloud, tous deux sous [Apache 2.0](extension/vendor/jsqr-LICENSE.txt).
- Familjen Grotesk, sous [OFL](extension/ui/clavero-font-OFL.txt).
- Musique du film : « Shiny Tech » de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), raccourcie et mixée avec voix et effets. Narration réalisée avec ElevenLabs.
- Les noms de produits appartiennent à leurs propriétaires, qui n’ont aucun lien avec Clavero.

## Historique des étoiles

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="Historique des étoiles" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
