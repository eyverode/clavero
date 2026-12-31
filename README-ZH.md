<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>所有钥匙，一手掌握。</strong></p>
  <p>Chrome 的密码和两步验证码管理器，数据保存在你的电脑里。无需账户即可使用。加密的云端副本只在你开启后才有。</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="最新版本"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="平台">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="许可证: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/">网站（英文）</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">下载</a> ·
    <a href="#功能">功能</a> ·
    <a href="#安装">安装</a> ·
    <a href="#从源码构建">从源码构建</a> ·
    <a href="https://github.com/eyverode/clavero/issues">问题反馈</a>
  </p>

  <p><sub><a href="README.md">English</a> · 简体中文 · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Clavero，Chrome 密码管理器：所有钥匙，一手掌握" width="100%">
</p>

## 为什么选择 Clavero

大多数密码管理器把保险库放在自己的服务器上，需要账户才能打开。Clavero 把它放在你的电脑里，无需注册，也无需续费。如果想在电脑丢失后仍能找回，可以开启云端副本，它在离开电脑之前就已加密。

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| 价格 | **免费，没有付费方案** | 免费方案和付费 Premium | 付费，可试用 14 天 |
| 账户 | **可选**，Google 账户或你的邮箱，仅用于云端副本 | 必需 | 必需 |
| 保险库的存放位置 | **你的电脑**，开启后另有一份加密副本 | 其云端，或你自建的服务器 | 其云端 |
| 一次性验证码（TOTP） | **包含** | 需要 Premium | 包含 |
| 电脑间同步 | 可选 | **有** | **有** |
| 手机应用 | 无，有只读网页 | **有** | **有** |
| 外部安全审计 | 无 | **有** | **有** |

<sub>核对日期：2026 年 12 月 28 日。来源：Bitwarden 的[方案](https://bitwarden.com/help/password-manager-plans/)和[审计](https://bitwarden.com/help/is-bitwarden-audited/)，1Password 的[价格](https://1password.com/pricing/password-manager)和[安全评估](https://support.1password.com/security-assessments/)。如果需要手机应用，Bitwarden 有，并提供免费方案。</sub>

| 操作 | 用时 |
| --- | --- |
| 填写延迟出现的表单 | **18 毫秒** |
| 保存一个账户 | **20 毫秒** |
| 打开含 1,000 个账户的保险库 | **87 毫秒** |
| 解锁（故意放慢，以拖慢猜测密码的人） | 233 毫秒 |

<sub>使用 Hush（Clavero 的原名）1.2.0 版本，在一台空闲的 1 GHz Core i5 笔记本电脑（Linux）上用 Chrome 测得，账户为虚构数据。并排比较，两者打开速度相同。</sub>

## 目录

- [为什么选择 Clavero](#为什么选择-clavero)
- [功能](#功能)
- [演示](#演示)
- [截图](#截图)
- [安装](#安装)
- [使用](#使用)
- [安全](#安全)
- [从源码构建](#从源码构建)
- [说明](#说明)
- [参与贡献](#参与贡献)
- [许可证](#许可证)
- [致谢](#致谢)
- [Star 历史](#star-历史)

## 功能

**填写**
- **自动填充：** 打开网页时填充，支持两步登录、页内菜单、右键菜单和 `Ctrl+Shift+L`。优先选择第一个默认用户名的账户。
- **边输入边补全：** 自动补全用户名或邮箱，并填入对应密码。银行卡和身份信息可按 `Tab` 填入第一个建议。
- **个人资料：** 保存一份身份信息后，要求姓名、地址、电话等内容的表单会自动填写，即使字段没有正确的标签也可以。它会适应每个表单：姓氏合并或分开、日期一栏或三栏、电话带或不带区号、选择省份后才加载的城市。证件、出生日期和银行卡需要你点击后才会填入。
- **字段里的钥匙：** 点击与你个人资料有关的字段，里面会出现一把小钥匙。点一下即可填完整个表单。如果 Clavero 不认识某个字段，你选择要填的内容，它会为该网站记住。
- **快速查找：** 按 `Ctrl+Shift+Y`，输入几个字母后按 `Enter`。当前页面的账户排在最前面，名称会随输入自动补全。
- **即时使用通行密钥：** 网站请求通行密钥时，Clavero 直接使用，不再弹出其他窗口。如果有多个，会列出它们，若你不另选，就用常用的那个登录。新建时，会优先建议你当前登录的账户。可在设置中关闭。
- **无痕窗口中的通行密钥：** 若网站加载时请求通行密钥，会用默认用户的通行密钥自动登录，每个网站一次。请先在 `chrome://extensions` 中开启“在无痕模式下启用”。没有通行密钥时，填入该账户。

**两步验证码**
- **直接从网页保存：** 网站显示二维码时，Clavero 会提示保存。点击一次“Guardar”（保存），它就会读取二维码、存入对应账户并填入六位数字。如果有多个可能的账户，或账户已有验证码，会先询问你。
- **掌握时间：** 图标周围的圆环随剩余时间减少，下一个验证码会提前显示。
- **无需联网：** 验证码在你的电脑上计算，从不使用摄像头。
- **导入：** 可用 Google Authenticator“转移账号”中二维码的图片、任意设置二维码的图片，或手动输入密钥。

**云端副本（开启后）**
- **先加密：** 整个保险库在你的电脑上加密后，才上传到**你自己的 Google Drive** 中的一个隐藏文件夹，占用你自己的空间。Google 无法读取，Clavero 的作者甚至看不到它的存在。
- **也可以用邮箱：** 一个主密码既打开账户，又加密副本。Clavero 只发送由它计算出的值，从不发送密码本身。这份副本存放在 Clavero 自己的服务器上，服务器能看到你的邮箱、大小和日期，但无法打开它。
- **在 Google 仍处于测试阶段：** 目前 Google 只允许 Clavero 测试名单中的账号启用 Drive 副本。用邮箱注册的账户对所有人开放。
- **找回：** 在另一台电脑上用同一个账户登录，再用主密码或恢复码打开副本。
- **多台电脑：** 更改会在电脑之间同步。如果两台电脑修改了同一条目，Clavero 会询问，并保留两个版本。
- **在手机上：** [claverokey.web.app](https://claverokey.web.app) 以只读方式显示你的账户和验证码，两分钟无操作后自动关闭。

**注册**
- **一键完成：** 在任意密码框中，列表最后一项是“生成并保存密码”（菜单为西班牙语或英语）。它会填入密码和确认密码，用户名为空时一并填写，保存后可撤销。
- **按顺序选用户名：** 在注册表单中，填入你的资料，以及在该网站还没有账户的第一个默认用户名。第一个已有账户时用第二个，依此类推。登录表单保持不变。
- **建议：** 在没有已存账户的注册表单上，建议用户名和密码，提交时保存。可在设置中关闭。
- **生成器：** 生成密码、密码短语和用户名，并提示弱密码、重复密码和 `http` 网站。

**保险库**
- **在弹出窗口中：** 当前网页的钥匙排在最前，并放大显示。按类型或收藏筛选，一键复制银行卡的卡号、有效期或 CVC，并可直接新建、编辑或删除，无需打开保险库。
- **不只是密码：** 支持通行密钥、TOTP、银行卡、身份、笔记和 SSH 密钥。
- **解锁：** 可用 PIN 解锁；在 Chrome 支持的设备上（Windows Hello、Touch ID）也可用指纹或面容。关闭 Chrome 后，需先输入一次主密码才能使用 PIN。
- **导入：** Bitwarden JSON（普通或带密码）和 CSV，以及 Chrome、Edge、Brave、Firefox、Safari、1Password、LastPass、KeePass、Dashlane 和 Proton Pass。
- **网站图标：** 直接读取 Chrome 已保存的图标，不会下载任何内容；没有图标时显示首字母。

**外观**
- **每个账户一把钥匙：** 齿形由账户名称决定，与密码无关，网站图标位于钥匙孔中。不用读文字就能找到账户。
- **Liquid Glass：** 仅用于导航栏，支持浅色和深色；如果系统要求减少透明度，它会变为不透明。
- **动画与声音：** 提示和更改带有动画与声音。声音可在设置中关闭，动画遵循“减少动态效果”。

## 演示

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>时长 26 秒，英语配音。默认静音播放，请打开声音。[网站上](https://eyver.top/clavero/#film)有九种语言的字幕。</sub>

## 截图

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="已锁定：大钥匙和主密码输入框" width="100%"><br><sub>已锁定：大钥匙和主密码输入框</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="列表：当前网页的钥匙放大显示，其余在下方" width="100%"><br><sub>列表：当前网页的钥匙放大显示，其余在下方</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="验证码及其剩余时间" width="100%"><br><sub>验证码及其剩余时间</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="网页输入框中的菜单" width="100%"><br><sub>网页输入框中的菜单</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Clavero 提示保存新账户" width="100%"><br><sub>Clavero 提示保存新账户</sub></td>
  </tr>
</table>

## 安装

Clavero 没有上架 Chrome 应用商店，新版本需要手动安装。

<details open>
<summary><b>Chrome、Edge、Brave 和 Chromium</b></summary>

1. 下载 [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip)（始终为最新版本），解压到一个会长期保留的文件夹，或克隆本仓库。
2. 打开 `chrome://extensions`，启用开发者模式，点击**加载已解压的扩展程序**，选择该文件夹（克隆时选 `extension/`）。
3. Clavero 会询问如何开始：使用 **Google**、使用**你的邮箱**，或**仅在这台电脑上**。如果账户已有副本，它会取回；如果没有，就在那里创建主密码。没有人能替你找回它，请妥善保管。
4. 在设置中填写你的**默认用户名**（`defaultUsers`），初始为空。

</details>

<details>
<summary><b>在电脑上的文件中保留副本</b>（可选）</summary>

如需在文件中保留一份副本，请打开“Ajustes”（设置）中的“Copias”（副本），点击“Guardar en Descargas”（保存到下载文件夹）。Chrome 只会请求一次权限，在 Windows、macOS 和 Linux 上都无需安装其他程序。副本为下载文件夹中的 `Clavero/clavero.json`，用主密码加密，每次更改后自动更新。如需恢复，请将其导入 Clavero 或 Bitwarden。如果 Chrome 设置为每次都询问保存位置，请先关闭该选项。

如需保存到其他位置，请点击“Elegir otra carpeta”（选择其他文件夹），选择任意文件夹，例如外接硬盘或“文档”。Chrome 关闭后可能收回该权限，这时 Clavero 会显示“Permitir”（允许）按钮。当 Chrome 提供每次访问时都允许的选项时，请选择它，之后就不会再询问。Brave 不显示这个选项。如需读取在 Clavero 之外更改的文件，请在 Linux 或 macOS 上克隆仓库，运行 `./install.sh`（需要 [Rust](https://rustup.rs/)），然后在“Escribir una ruta exacta”（输入准确路径）中填写路径。

| 文件 | 行为 |
| --- | --- |
| `.json`（Bitwarden） | 始终是保险库的最新副本，用你的主密码以 Bitwarden 的格式加密，因此 Bitwarden 也能打开。Clavero 会写入每次更改。你可以关闭加密；关闭后，任何打开该文件的人都能读取。 |
| `.csv` | 文件变化时重新读取。Clavero 从不写入。 |
| `.hush` | Clavero 自有格式的加密保险库，可读写。Clavero 原名 Hush，保留此扩展名是为了仍能打开旧副本。 |

</details>

所有版本及各版本的更新内容见 [Releases](https://github.com/eyverode/clavero/releases)。如要校验下载的文件，请与 `SHA256SUMS.txt` 对比：`sha256sum --check --ignore-missing SHA256SUMS.txt`。

更新时，用新 ZIP 中的文件替换文件夹里的文件，然后在 `chrome://extensions` 中点击重新加载。已保存的内容会保留。

## 使用

| 想要… | 这样做 |
| --- | --- |
| **填写账户** | 打开网页。如果没有自动填写，点击输入框或按 `Ctrl+Shift+L`。 |
| **查找账户** | 按 `Ctrl+Shift+Y`，输入几个字母后按 `Enter`。 |
| **创建账户** | 点击密码框，选择“生成并保存密码”。 |
| **填写银行卡或身份信息** | 点击字段里的钥匙，或开始输入，然后按 `Tab`。 |
| **复制卡号、有效期或 CVC** | 打开 Clavero，选择“Tarjetas”（银行卡），点击卡片上的按钮。 |
| **迁移已有密码** | 从现在的密码管理器导出，再将文件导入 Clavero。之后请删除该文件：它是明文。 |
| **保存两步验证码** | 在显示二维码的网页上，点击 Clavero 提示中的“Guardar”（保存）。如果没有提示，打开 Clavero，选择“Códigos”（验证码），点击 **+**。 |
| **开启云端副本** | 在 Clavero 窗口或“Ajustes”（设置）中点击“Continuar con Google”（使用 Google 继续）或“Continuar con mi correo”（使用我的邮箱继续），选择你的账户，并把恢复码写在纸上。 |
| **在另一台电脑上找回保险库** | 在那台电脑上安装 Clavero，在第一个界面用同一个账户登录。 |
| **不用云端转移** | 使用加密的 `.hush` 文件。 |

## 安全

保险库使用 AES-256-GCM 加密，密钥由主密码经 Argon2id（64 MiB，3 次）在 Rust/WebAssembly 中派生。网页只会收到正在填写的那一条凭据，而且仅当浏览器报告的来源匹配时才会收到。

[manifest](extension/manifest.json) 列出了 Chrome 允许 Clavero 的页面和后台进程连接的仅有的四个外部地址。`www.googleapis.com` 用于把加密副本保存到你的 Drive。`identitytoolkit.googleapis.com`、`securetoken.googleapis.com` 和 `firestore.googleapis.com` 用于邮箱账户，以及以前用 Hush（Clavero 的旧名）创建的副本。副本关闭时，Clavero 不会使用其中任何一个。

它只向 Google 请求一项权限：[`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth)，即它自己的隐藏文件夹，不涉及你的其他文件。

副本使用与保险库相同的密钥加密后上传。该密钥还会用恢复码再加密一份，恢复码只显示一次，从不上传。能进入你 Google 账户或 Clavero 服务器的人可以下载加密副本并尝试猜测主密码，所以请选择较长的主密码。[隐私页面（英文）](https://eyver.top/clavero/privacy/)说明了保存哪些内容、谁能看到以及如何删除。

## 从源码构建

`extension/` 中的扩展可直接运行。Rust 部分包括加密模块（WebAssembly）和读取本地文件的程序。需要 [Rust 工具链](https://rustup.rs/)。

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

二维码读取、Google 登录和只读网页由 `cloud/` 打包，所用项目在 `cloud/config.json` 中设置。如果其中的 `projectId` 和 `driveClient` 都为空，构建结果不含云端功能，也不会连接任何地址：

```sh
cd cloud && npm ci && npm run build
```

单元测试只需要 Node.js：

```sh
node --test test/*.test.mjs
```

## 说明

- 没有手机应用。网页版只读，不会填写其他网页。
- 仅支持基于时间的验证码（TOTP 和 Steam），不支持短信、推送确认和基于计数器的验证码。
- `.json` 文件也包含验证码密钥。如果关闭加密，它们会以明文保存在其中。
- 未经过外部安全审计。代码是开放的，任何人都可以审查。
- 如果忘记主密码，又没有云端副本及其恢复码，保险库将无法打开。
- 设置界面和只读网页为西班牙语；输入框菜单支持西班牙语和英语。
- 结构特殊的网页可能无法识别。

## 参与贡献

发现了错误，或者某个网站无法填写？请[提交 issue](https://github.com/eyverode/clavero/issues) 并附上网页地址，切勿附上你的数据。欢迎提交 pull request。具体方法见 [Contributing](CONTRIBUTING.md)（英文）。如要报告安全漏洞，请按照[安全政策](SECURITY.md)私下提交，切勿公开发 issue。

## 许可证

Clavero 采用 [MIT](LICENSE) 许可证。

## 致谢

- [Public Suffix List](https://publicsuffix.org)（MPL-2.0），用于判断每个账户属于哪个网站。
- [jsQR](https://github.com/cozmo/jsQR)（读取二维码）和 [Firebase SDK](https://github.com/firebase/firebase-js-sdk)（云端副本），均采用 [Apache 2.0](extension/vendor/jsqr-LICENSE.txt) 许可证。
- Familjen Grotesk，采用 [OFL](extension/ui/clavero-font-OFL.txt) 许可证。
- 影片音乐：[Kevin MacLeod](https://incompetech.com/music/royalty-free/) 的 “Shiny Tech”，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，经过剪短并与旁白和音效混合。旁白由 ElevenLabs 制作。
- 各产品名称归其所有者所有，他们与 Clavero 无关。

## Star 历史

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="Star 历史" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
