<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>すべての鍵を、この手に。</strong></p>
  <p>Chrome 向けのパスワードと2段階認証コードの管理ツールです。データはお使いのコンピューターに保存され、アカウントがなくても使えます。暗号化したクラウドコピーは、必要な場合にだけオンにしてください。</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="最新リリース"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="対応ブラウザ">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="ライセンス：MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/">ウェブサイト</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">ダウンロード</a> ·
    <a href="#機能">機能</a> ·
    <a href="#インストール">インストール</a> ·
    <a href="#ソースからのビルド">ソースからのビルド</a> ·
    <a href="https://github.com/eyverode/clavero/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · 日本語 · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Chrome 向けパスワードマネージャー Clavero：すべての鍵を、この手に" width="100%">
</p>

## Clavero を選ぶ理由

多くのパスワードマネージャーは、保管庫を自社のサーバーに置き、開くにはアカウントが必要です。Clavero は保管庫をお使いのコンピューターに置きます。登録も更新も必要ありません。コンピューターを失ったときに備えたい場合は、外に出る前に暗号化されるコピーをオンにできます。

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| 料金 | **無料、有料プランなし** | 無料プランと有料の Premium | 有料、14日間の試用あり |
| アカウント | **任意**。Google またはメールアドレスで、クラウドコピーにのみ使用 | 必須 | 必須 |
| 保管庫の場所 | **お使いのコンピューター**。オンにすれば暗号化コピーも | 同社のクラウド、または自分で運用するサーバー | 同社のクラウド |
| ワンタイムコード（TOTP） | **標準搭載** | Premium で利用可能 | 標準搭載 |
| コンピューター間の同期 | 任意 | **あり** | **あり** |
| スマートフォンアプリ | なし。閲覧専用の Web サイト | **あり** | **あり** |
| 外部のセキュリティ監査 | なし | **あり** | **あり** |

<sub>2026年12月28日に確認：Bitwarden の[プラン](https://bitwarden.com/help/password-manager-plans/)と[監査](https://bitwarden.com/help/is-bitwarden-audited/)、1Password の[料金](https://1password.com/pricing/password-manager)と[評価](https://support.1password.com/security-assessments/)。スマートフォンアプリが必要な場合は、Bitwarden にアプリと無料プランがあります。</sub>

| 操作 | 時間 |
| --- | --- |
| 後から表示されるフォームへの入力 | **18 ms** |
| ログイン情報の保存 | **20 ms** |
| 1,000件のログイン情報がある状態で開く | **87 ms** |
| ロック解除（推測を遅らせるため、あえて時間をかけています） | 233 ms |

<sub>Linux の Chrome で、アイドル状態の 1 GHz Core i5 ノートパソコンと架空のログイン情報を使い、Clavero の旧名である Hush のバージョン 1.2.0 で測定しました。両者を並べて比べても、開く時間は同じです。</sub>

## 目次

- [Clavero を選ぶ理由](#clavero-を選ぶ理由)
- [機能](#機能)
- [デモ](#デモ)
- [スクリーンショット](#スクリーンショット)
- [インストール](#インストール)
- [使い方](#使い方)
- [セキュリティ](#セキュリティ)
- [ソースからのビルド](#ソースからのビルド)
- [注意事項](#注意事項)
- [コントリビューション](#コントリビューション)
- [ライセンス](#ライセンス)
- [謝辞](#謝辞)
- [Star の推移](#star-の推移)

## 機能

**自動入力**
- **オートフィル**：ページの読み込み時にログイン情報を入力します。2段階のフォームにも対応し、ページ内メニュー、右クリックメニュー、`Ctrl+Shift+L` からも実行できます。最初の既定ユーザーのアカウントを選びます。
- **入力しながら**：ユーザー名やメールアドレスを補完し、対応するパスワードを入れます。カードと個人情報は、`Tab` で最初の候補を入力します。
- **個人情報**：個人情報を1件保存していれば、氏名、住所、電話番号などを尋ねるフォームは自動で入力されます。項目に正しいラベルがない場合も対応します。姓が一つでも二つに分かれていても、日付が1欄でも3欄でも、電話番号に国番号があってもなくても、州の後に読み込まれる都市でも、フォームに合わせます。身分証、生年月日、カードは、クリックするまで入力しません。
- **入力欄の鍵**：自分の情報を入れる欄をクリックすると、小さな鍵が表示されます。1回のクリックでフォーム全体を入力します。Clavero が知らない欄では、入れる内容を選ぶと、そのサイト用に記憶します。
- **クイック検索**：`Ctrl+Shift+Y`、数文字、`Enter`。開いているページのアカウントが先に並び、入力中に名前が補完されます。
- **パスキーをすぐに使用**：サイトがパスキーを求めると、Clavero は別のウィンドウを開かずに使います。複数ある場合は一覧を表示し、別のものを選ばなければいつものパスキーでサインインします。新しく作るときは、サインイン中のアカウントを最初に提案します。設定でオフにできます。
- **シークレット モードのパスキー**：読み込み時にパスキーを求めるサイトでは、既定ユーザーのパスキーでサインインします（サイトごとに1回）。先に `chrome://extensions` で「シークレット モードでの実行を許可する」をオンにしてください。パスキーがない場合は、そのアカウントを入力します。

**2段階認証コード**
- **ページから保存**：サイトが QR コードを表示すると、Clavero が保存を提案します。**Guardar** を1回クリックすると、コードを読み取り、該当するアカウントに追加して、6桁の数字を入力します。候補のアカウントが複数ある場合や、すでにコードが登録されている場合は、先に確認します。
- **余裕をもって**：アイコンの周りのリングがコードの残り時間とともに減り、次のコードは必要になる前に表示されます。
- **接続なしでも**：コードはお使いのコンピューター上で計算します。カメラは一切使いません。
- **移行**：Google Authenticator の**アカウントを移行**で表示される QR コードの画像、設定用 QR コードの画像、または手入力したキーから取り込めます。

**クラウドコピー（オンにした場合）**
- **先に暗号化**：保管庫全体をコンピューター上でロックしてから、<b>ご自身の Google ドライブ</b>内の、ご自身の領域にある隠しフォルダーにアップロードします。Google はその内容を読めず、Clavero の作者は存在すら分かりません。
- **メールアドレスでも**：1つのマスターパスワードでアカウントを開き、コピーを暗号化します。Clavero が送るのはそこから計算した値だけで、パスワード自体は送りません。このコピーは Clavero のサーバーに置かれます。サーバーに見えるのはメールアドレス、サイズ、日時だけで、中身は開けません。
- **Google ではまだテスト中:** 現在、Google ドライブへのコピーを有効にできるのは Clavero のテストリストにあるアカウントだけです。メールアドレスのアカウントは誰でも使えます。
- **復旧の手段**：別のコンピューターで同じアカウントにサインインし、マスターパスワードかリカバリーコードでコピーを開きます。
- **複数のコンピューター**：変更は相互に反映されます。2台で同じ項目を編集した場合、Clavero は確認を求め、両方の版を残します。
- **スマートフォンから**：[claverokey.web.app](https://claverokey.web.app) でアカウントとコードを閲覧専用で表示できます。2分間操作がないと閉じます。

**新規登録**
- **ワンクリック**：どのパスワード欄でも、一覧の末尾に **Generate and save password** があります。パスワードと確認欄を入力し、ユーザー名が空なら追加して保存し、**Undo** を表示します。
- **次のユーザー**：登録フォームでは、個人情報と、そのサイトにアカウントがない最初の既定ユーザーを入力します。1番目にすでにアカウントがあれば2番目、というように進みます。ログインフォームはそのままです。
- **提案**：保存済みアカウントのない登録フォームでは、ユーザー名とパスワードを提案し、送信時に保存します。設定でオフにできます。
- **ジェネレーター**：パスワード、パスフレーズ、ユーザー名を生成します。弱いパスワード、使い回し、`http` のログインを指摘します。

**保管庫**
- **ポップアップから**：今開いているページの鍵が、大きく最初に表示されます。種類やお気に入りで絞り込み、カードの番号、有効期限、CVC をワンクリックでコピーし、保管庫を開かずに作成、編集、削除ができます。
- **パスワード以外も**：パスキー、TOTP コード、カード、個人情報、メモ、SSH キーを保存して利用できます。
- **ロック解除**：PIN、または Chrome が対応する環境では指紋や顔（Windows Hello、Touch ID）で解除できます。Chrome を閉じた後は、PIN の前に一度マスターパスワードが必要です。
- **移行**：Bitwarden の JSON（平文またはパスワード保護）と CSV のほか、Chrome、Edge、Brave、Firefox、Safari、1Password、LastPass、KeePass、Dashlane、Proton Pass に対応します。
- **サイトのアイコン**：訪問したサイトについて Chrome が保持しているアイコンを読み込みます。何もダウンロードしません。アイコンがないサイトは頭文字のままです。

**見た目**
- **アカウントごとの鍵**：鍵の刻みはパスワードではなくアカウント名から作られ、持ち手の穴にはサイトのアイコンが入ります。読む前にアカウントを見分けられます。
- **Liquid Glass**：ナビゲーションにのみ使い、ライトとダークに対応します。システムで透明度を下げる設定にしている場合は不透明になります。
- **動きと音**：通知や変化にはアニメーションと音が付きます。音は設定でオフにでき、アニメーションは「視差効果を減らす」設定に従います。

## デモ

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>26秒、英語音声。最初は消音なので、音を出してご覧ください。9言語の字幕付きは[ウェブサイト](https://eyver.top/clavero/#film)で見られます。</sub>

## スクリーンショット

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="ロック画面：大きな鍵とマスターパスワードの入力欄" width="100%"><br><sub>ロック画面：大きな鍵とマスターパスワードの入力欄</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="一覧：このページの鍵が大きく表示され、残りはその下に並ぶ" width="100%"><br><sub>一覧：このページの鍵が大きく表示され、残りはその下に並ぶ</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="コード一覧：それぞれに残り時間を表示" width="100%"><br><sub>コード一覧：それぞれに残り時間を表示</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="ページの入力欄内に表示されるメニュー" width="100%"><br><sub>ページの入力欄内に表示されるメニュー</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="新しいログイン情報の保存を提案する Clavero" width="100%"><br><sub>新しいログイン情報の保存を提案する Clavero</sub></td>
  </tr>
</table>

## インストール

Clavero は Chrome ウェブストアで公開していないため、新しいバージョンは手動でインストールします。

<details open>
<summary><b>Chrome、Edge、Brave、Chromium</b></summary>

1. [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip)（常に最新版）をダウンロードし、残しておくフォルダーに展開します。またはリポジトリをクローンします。
2. `chrome://extensions` を開き、デベロッパー モードをオンにして、**パッケージ化されていない拡張機能を読み込む**を選び、そのフォルダーを指定します（クローンした場合は `extension/`）。
3. Clavero が始め方を尋ねます。**Google**、**メールアドレス**、**このコンピューターだけ**から選びます。アカウントにすでにコピーがあれば復元します。なければ、そこでマスターパスワードを作成します。誰も代わりに復元できないので、安全な場所に保管してください。
4. 設定で<b>既定ユーザー</b>（`defaultUsers`）を入力します。初期状態は空です。

</details>

<details>
<summary><b>コンピューター上のファイルへのコピー</b>（任意）</summary>

ファイルにコピーを残すには、**Ajustes**、**Copias** の順に開き、**Guardar en Descargas** を押します。Chrome が一度だけ権限を確認します。Windows、macOS、Linux のいずれでも、インストールするものはありません。コピーはダウンロードフォルダーの `Clavero/clavero.json` で、マスターパスワードで暗号化され、変更のたびに更新されます。復元するには、Clavero か Bitwarden にインポートします。Chrome がファイルごとに保存先を確認する設定になっている場合は、先にオフにしてください。

別の場所に保存するには、**Elegir otra carpeta** を押して、外付けドライブやドキュメントなど好きなフォルダーを選びます。Chrome は終了時にこの権限を取り消すことがあり、その場合 Clavero に **Permitir** ボタンが表示されます。Chrome が毎回の訪問で許可する選択肢を表示したら、それを選ぶと以後は確認されません。Brave ではこの選択肢は表示されません。Clavero の外で変更されるファイルを読み込むには、Linux と macOS でリポジトリをクローンし、`./install.sh` を実行して（[Rust](https://rustup.rs/) が必要）、**Escribir una ruta exacta** にパスを入力します。

| ファイル | 動作 |
| --- | --- |
| `.json`（Bitwarden） | 常に保管庫の最新のコピーで、Bitwarden 独自の形式によりマスターパスワードでロックされるため、Bitwarden でも開けます。Clavero はすべての変更を書き込みます。暗号化はオフにできますが、その場合はファイルを開いた人が誰でも読めます。 |
| `.csv` | 変更されると読み直します。Clavero が書き込むことはありません。 |
| `.hush` | Clavero 独自の暗号化保管庫で、読み書きします。Clavero は以前 Hush という名前だったため、古いコピーも開けるようにこの拡張子を残しています。 |

</details>

すべてのバージョンとそれぞれの変更点は [Releases](https://github.com/eyverode/clavero/releases) にあります。ダウンロードしたファイルは、`SHA256SUMS.txt` と照合して確認できます：`sha256sum --check --ignore-missing SHA256SUMS.txt`。

更新するには、フォルダー内のファイルを新しい ZIP のファイルに置き換え、`chrome://extensions` で再読み込みを押します。保存した内容は残ります。

## 使い方

| やりたいこと | 操作 |
| --- | --- |
| **ログイン情報を入力する** | ページを開きます。入力されない場合は、欄をクリックするか `Ctrl+Shift+L` を押します。 |
| **アカウントを探す** | `Ctrl+Shift+Y`、数文字、`Enter`。 |
| **アカウントを作成する** | パスワード欄をクリックし、**Generate and save password** を選びます。 |
| **カードや個人情報を入力する** | 欄の鍵をクリックするか、入力を始めて `Tab` を押します。 |
| **カードの番号、有効期限、CVC をコピーする** | Clavero を開き、**Tarjetas** を選んで、カード上のボタンを押します。 |
| **パスワードを取り込む** | 現在のマネージャーから書き出し、そのファイルを Clavero にインポートします。その後、ファイルは削除してください。平文です。 |
| **2段階認証コードを保存する** | QR コードのあるページで、Clavero の通知の **Guardar** を押します。通知がない場合は、Clavero を開き、**Códigos**（コード）を選んで **+** を押します。 |
| **クラウドコピーをオンにする** | Clavero のウィンドウか **Ajustes** で **Continuar con Google** または **Continuar con mi correo** を押し、アカウントを選びます。リカバリーコードは紙に書き留めてください。 |
| **別のコンピューターで保管庫を取り戻す** | そのコンピューターに Clavero をインストールし、最初の画面で同じアカウントにサインインします。 |
| **クラウドなしで持ち運ぶ** | 暗号化された `.hush` ファイルで持ち出します。 |

## セキュリティ

保管庫は AES-256-GCM で暗号化します。鍵は、Rust/WebAssembly の Argon2id（64 MiB、3パス）でマスターパスワードから導出します。ページが受け取るのは入力中の認証情報1件だけで、それもブラウザが報告するオリジンが一致する場合に限ります。

[マニフェスト](extension/manifest.json)には、Clavero のページとバックグラウンドプロセスに Chrome が接続を許可する、外部アドレスが4つだけ記載されています。`www.googleapis.com` は暗号化コピーをお使いのドライブに保管します。`identitytoolkit.googleapis.com`、`securetoken.googleapis.com`、`firestore.googleapis.com` は、メールアドレスのアカウントと、Clavero の旧名である Hush で作成した以前のコピーに使います。コピーがオフの間、Clavero はこれらを一切使いません。

Google に求める権限は [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) だけです。専用の隠しフォルダーのみで、ほかのファイルにはアクセスしません。

コピーは保管庫と同じ鍵で暗号化してアップロードします。その鍵はリカバリーコードでもラップします。リカバリーコードは一度だけ表示され、アップロードされることはありません。Google アカウントや Clavero のサーバーに侵入した人は、暗号化コピーをダウンロードしてマスターパスワードを試すことができるため、長いものを選んでください。何が保存され、誰が閲覧でき、どう削除するかは、[プライバシーページ](https://eyver.top/clavero/privacy/)に記載しています。

## ソースからのビルド

拡張機能は `extension/` の状態のまま動作します。Rust で書かれているのは、暗号化（WebAssembly）とローカルファイルを読むプログラムです。[Rust ツールチェーン](https://rustup.rs/)が必要です。

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

QR リーダー、Google サインイン、閲覧専用の Web サイトは `cloud/` からバンドルし、プロジェクトは `cloud/config.json` で設定します。`projectId` と `driveClient` の両方が空の場合、ビルドにはクラウド機能がなく、どこにも接続しません。

```sh
cd cloud && npm ci && npm run build
```

単体テストに必要なのは Node.js だけです。

```sh
node --test test/*.test.mjs
```

## 注意事項

- スマートフォンアプリはありません。Web サイトは閲覧専用で、ほかのページへの入力はしません。
- 対応するのは時間ベースのコード（TOTP と Steam）だけです。SMS、プッシュ承認、カウンターベースのコードには対応していません。
- `.json` ファイルにはコードのキーも含まれます。暗号化をオフにすると、平文で保存されます。
- 外部のセキュリティ監査は受けていません。コードは公開しているので、誰でも確認できます。
- マスターパスワードを忘れ、リカバリーコード付きのクラウドコピーもない場合、保管庫は失われます。
- 設定画面と閲覧専用の Web サイトはスペイン語です。入力欄のメニューはスペイン語と英語です。
- 特殊なフォームを使うサイトでは、動作しないことがあります。

## コントリビューション

不具合や、Clavero が入力できないサイトを見つけた場合は、ページのアドレスを添えて [Issue を作成](https://github.com/eyverode/clavero/issues)してください。ご自身のデータは決して記載しないでください。プルリクエストを歓迎します。方法は [Contributing](CONTRIBUTING.md) をご覧ください。脆弱性を報告する場合は、[セキュリティポリシー](SECURITY.md)に従い、Issue ではなく非公開で行ってください。

## ライセンス

Clavero は [MIT](LICENSE) ライセンスで提供しています。

## 謝辞

- [Public Suffix List](https://publicsuffix.org)（MPL-2.0）：各ログイン情報がどのサイトのものかを判定するために使用しています。
- QR コードを読み取る [jsQR](https://github.com/cozmo/jsQR) と、クラウドコピー用の [Firebase SDK](https://github.com/firebase/firebase-js-sdk)。いずれも [Apache 2.0](extension/vendor/jsqr-LICENSE.txt) です。
- Familjen Grotesk（[OFL](extension/ui/clavero-font-OFL.txt)）。
- 映像の音楽: [Kevin MacLeod](https://incompetech.com/music/royalty-free/) の「Shiny Tech」、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。短く編集し、声と効果音を重ねました。ナレーションは ElevenLabs で作成しました。
- 製品名はそれぞれの所有者に帰属し、所有者は Clavero と一切関係ありません。

## Star の推移

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="Star の推移" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
