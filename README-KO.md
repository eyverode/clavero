<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>모든 열쇠를 한 손에.</strong></p>
  <p>비밀번호와 2단계 인증 코드를 내 컴퓨터에 보관하는 Chrome 확장 프로그램입니다. 계정 없이 작동합니다. 암호화된 클라우드 사본은 원할 때만 켜면 됩니다.</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="최신 릴리스"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="플랫폼">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="라이선스: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/">웹사이트</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">다운로드</a> ·
    <a href="#기능">기능</a> ·
    <a href="#설치">설치</a> ·
    <a href="#소스에서-빌드하기">소스에서 빌드하기</a> ·
    <a href="https://github.com/eyverode/clavero/issues">이슈</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · 한국어 · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Clavero, Chrome용 비밀번호 관리자: 모든 열쇠를 한 손에" width="100%">
</p>

## Clavero를 선택하는 이유

대부분의 비밀번호 관리자는 보관함을 자체 서버에 두며, 열려면 계정이 필요합니다. Clavero는 보관함을 내 컴퓨터에 두므로 가입할 것도, 갱신할 것도 없습니다. 그 컴퓨터를 잃었을 때를 대비하고 싶다면, 컴퓨터를 떠나기 전에 암호화되는 사본을 켤 수 있습니다.

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| 가격 | **무료, 유료 요금제 없음** | 무료 요금제와 유료 Premium | 유료, 14일 체험 |
| 계정 | **선택 사항**, 클라우드 사본에만 쓰는 Google 또는 이메일 계정 | 필수 | 필수 |
| 보관함 저장 위치 | **내 컴퓨터**, 켜면 암호화된 사본 추가 | 해당 업체의 클라우드 또는 직접 운영하는 서버 | 해당 업체의 클라우드 |
| 일회용 코드(TOTP) | **포함** | Premium에서 제공 | 포함 |
| 컴퓨터 간 동기화 | 선택 사항 | **지원** | **지원** |
| 휴대전화 앱 | 없음, 읽기 전용 웹사이트 | **있음** | **있음** |
| 외부 보안 감사 | 받지 않음 | **받음** | **받음** |

<sub>2026년 12월 28일 확인: Bitwarden의 [요금제](https://bitwarden.com/help/password-manager-plans/)와 [감사](https://bitwarden.com/help/is-bitwarden-audited/), 1Password의 [가격](https://1password.com/pricing/password-manager)과 [보안 평가](https://support.1password.com/security-assessments/). 휴대전화 앱이 필요하다면 Bitwarden에 앱과 무료 요금제가 있습니다.</sub>

| 작업 | 시간 |
| --- | --- |
| 늦게 나타나는 양식 채우기 | **18 ms** |
| 로그인 정보 저장 | **20 ms** |
| 로그인 1,000개가 있는 상태로 열기 | **87 ms** |
| 잠금 해제(추측 공격을 늦추기 위해 일부러 느리게) | 233 ms |

<sub>Linux의 Chrome에서, 1 GHz Core i5를 탑재한 유휴 상태의 노트북과 가상 로그인 정보로, Clavero의 이전 이름인 Hush 1.2.0 버전을 측정했습니다. 나란히 비교하면 두 버전을 여는 시간은 같습니다.</sub>

## 목차

- [Clavero를 선택하는 이유](#clavero를-선택하는-이유)
- [기능](#기능)
- [데모](#데모)
- [스크린샷](#스크린샷)
- [설치](#설치)
- [사용법](#사용법)
- [보안](#보안)
- [소스에서 빌드하기](#소스에서-빌드하기)
- [참고 사항](#참고-사항)
- [기여하기](#기여하기)
- [라이선스](#라이선스)
- [감사의 말](#감사의-말)
- [스타 기록](#스타-기록)

## 기능

**자동 입력**
- **자동 완성:** 페이지가 로드될 때, 2단계 양식에서도, 페이지 내 메뉴, 오른쪽 클릭 메뉴, `Ctrl+Shift+L`로 로그인 정보를 입력합니다. 첫 번째 기본 사용자의 계정을 고릅니다.
- **입력하는 동안:** 사용자 이름이나 이메일을 완성하고 해당 비밀번호를 넣습니다. 카드와 신원 정보는 `Tab`을 누르면 첫 번째 제안이 입력됩니다.
- **내 정보:** 신원 정보를 하나만 저장해 두면 이름, 주소, 전화번호 등을 묻는 양식이 자동으로 채워집니다. 입력란에 제대로 된 이름표가 없어도 됩니다. 성이 하나든 둘로 나뉘든, 날짜가 한 칸이든 세 칸이든, 전화번호에 국가 번호가 있든 없든, 주를 고른 뒤 불러오는 도시까지 양식에 맞춥니다. 신분증, 생년월일, 모든 카드 정보는 클릭할 때까지 기다립니다.
- **입력란의 열쇠:** 내 정보에 관한 입력란을 클릭하면 작은 열쇠가 나타납니다. 한 번 클릭하면 양식 전체가 채워집니다. Clavero가 모르는 입력란은 넣을 내용을 고르면 그 사이트에서 기억합니다.
- **빠른 검색:** `Ctrl+Shift+Y`, 글자 몇 개, `Enter`. 열려 있는 페이지의 계정이 먼저 나오고, 입력하는 동안 이름이 완성됩니다.
- **패스키 바로 사용:** 사이트가 패스키를 요청하면 Clavero가 다른 창 없이 바로 사용합니다. 여러 개라면 목록을 보여 주고, 다른 것을 고르지 않으면 평소 쓰던 패스키로 로그인합니다. 새로 만들 때는 로그인한 계정을 먼저 제안합니다. 설정에서 끌 수 있습니다.
- **시크릿 모드의 패스키:** 로드하자마자 패스키를 요구하는 사이트에서 기본 사용자의 패스키로 로그인하며, 사이트당 한 번입니다. 먼저 `chrome://extensions`에서 "시크릿 모드에서 허용"을 켜세요. 패스키가 없으면 해당 계정을 입력합니다.

**2단계 인증 코드**
- **페이지에서 저장:** 사이트가 QR 코드를 표시하면 Clavero가 보관을 제안합니다. **Guardar**를 한 번 클릭하면 코드를 읽어 일치하는 계정에 추가하고 6자리 숫자를 입력합니다. 일치할 수 있는 계정이 여러 개이거나 한 계정에 이미 코드가 있으면 먼저 물어봅니다.
- **제때에:** 코드의 유효 시간이 줄어들수록 아이콘 둘레의 고리가 비워지고, 다음 코드는 필요해지기 전에 표시됩니다.
- **인터넷 연결 없이:** 코드는 내 컴퓨터에서 계산합니다. 카메라는 전혀 사용하지 않습니다.
- **옮겨 오기:** Google Authenticator의 **계정 이전**에 나오는 QR 코드 이미지, 아무 설정용 QR 코드 이미지, 직접 입력한 키에서 가져옵니다.

**클라우드 사본(켠 경우)**
- **먼저 암호화:** 보관함 전체를 내 컴퓨터에서 잠근 뒤 **본인의 Google Drive**에 있는 숨김 폴더, 즉 본인의 저장 공간 안에 업로드합니다. Google은 내용을 읽을 수 없고, Clavero 제작자는 그 존재조차 볼 수 없습니다.
- **이메일로도 가능:** 마스터 비밀번호 하나로 계정을 열고 사본을 암호화합니다. Clavero는 비밀번호가 아니라 그것으로 계산한 값만 보냅니다. 이 사본은 Clavero 서버에 있으며, 서버는 이메일, 크기, 날짜만 볼 수 있고 사본을 열 수 없습니다.
- **Google에서는 아직 테스트 중:** 지금은 Clavero 테스트 목록에 있는 계정만 Google Drive 사본을 켤 수 있습니다. 이메일 계정은 누구나 쓸 수 있습니다.
- **되찾는 방법:** 다른 컴퓨터에서 같은 계정으로 로그인한 뒤 마스터 비밀번호나 복구 코드로 사본을 엽니다.
- **여러 컴퓨터:** 변경 사항이 컴퓨터 사이에 전달됩니다. 두 곳에서 같은 항목을 수정하면 Clavero가 물어보고 두 버전을 모두 보관합니다.
- **휴대전화에서:** [claverokey.web.app](https://claverokey.web.app)에서 계정과 코드를 읽기 전용으로 볼 수 있으며, 2분 동안 활동이 없으면 닫힙니다.

**회원 가입**
- **클릭 한 번:** 모든 비밀번호 입력란에서 목록 마지막에 **Generate and save password**가 있습니다. 비밀번호와 확인란을 채우고, 사용자 이름이 비어 있으면 추가한 뒤 저장하고 **Undo**를 제공합니다.
- **다음 차례의 사용자:** 가입 양식에는 내 정보와 함께, 기본 사용자 중 해당 사이트에 계정이 없는 첫 번째 사용자를 입력합니다. 첫 번째 사용자에게 이미 계정이 있으면 두 번째를 쓰는 식입니다. 로그인 양식은 그대로 둡니다.
- **제안:** 저장된 계정이 없는 가입 양식에서는 사용자 이름과 비밀번호를 제안하고, 제출할 때 저장합니다. Settings에서 끌 수 있습니다.
- **생성기:** 비밀번호, 암호문, 사용자 이름을 생성합니다. 취약하거나 재사용한 비밀번호와 `http` 로그인을 알려 줍니다.

**보관함**
- **팝업에서:** 지금 보고 있는 페이지의 열쇠가 맨 앞에 크게 나옵니다. 유형이나 즐겨찾기로 거르고, 카드의 번호, 유효기간, CVC를 한 번의 클릭으로 복사하며, 보관함을 열지 않고도 생성, 편집, 삭제할 수 있습니다.
- **비밀번호 그 이상:** 패스키, TOTP 코드, 카드, 신원 정보, 메모, SSH 키를 저장하고 사용합니다.
- **잠금 해제:** PIN으로, 또는 Chrome이 허용하는 경우 지문이나 얼굴(Windows Hello, Touch ID)로 해제합니다. Chrome을 닫은 뒤에는 PIN을 쓰기 전에 마스터 비밀번호를 한 번 입력해야 합니다.
- **옮겨 오기:** Bitwarden JSON(일반 또는 비밀번호 보호)과 CSV를 비롯해 Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane, Proton Pass를 읽습니다.
- **사이트 아이콘:** 방문한 사이트에 대해 Chrome이 자체 저장해 둔 것에서 읽습니다. 아무것도 다운로드하지 않으며, 거기에 아이콘이 없는 사이트는 글자를 그대로 씁니다.

**외관**
- **계정마다 하나의 열쇠:** 열쇠의 홈 모양은 비밀번호가 아니라 계정 이름에서 나오며, 열쇠 머리의 구멍에는 사이트 아이콘이 들어갑니다. 읽기 전에 계정을 알아볼 수 있습니다.
- **Liquid Glass:** 탐색 영역에만 적용하고 밝은 모드와 어두운 모드를 모두 지원하며, 시스템에서 투명도를 줄이도록 설정하면 불투명해집니다.
- **모션과 사운드:** 알림과 변경 사항에 애니메이션과 소리가 있습니다. 소리는 Settings에서 끌 수 있고, 애니메이션은 “동작 줄이기” 설정을 따릅니다.

## 데모

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>26초, 영어 음성. 처음에는 음소거 상태이니 소리를 켜세요. 9개 언어 자막은 [웹사이트](https://eyver.top/clavero/#film)에서 볼 수 있습니다.</sub>

## 스크린샷

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="잠금 화면: 큰 열쇠와 마스터 비밀번호 입력란" width="100%"><br><sub>잠금 화면: 큰 열쇠와 마스터 비밀번호 입력란</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="목록: 현재 페이지의 열쇠는 크게, 나머지는 아래에" width="100%"><br><sub>목록: 현재 페이지의 열쇠는 크게, 나머지는 아래에</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="각각 남은 시간이 표시된 코드 목록" width="100%"><br><sub>각각 남은 시간이 표시된 코드 목록</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="페이지 입력란 안의 메뉴" width="100%"><br><sub>페이지 입력란 안의 메뉴</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="새 로그인 정보 저장을 제안하는 Clavero" width="100%"><br><sub>새 로그인 정보 저장을 제안하는 Clavero</sub></td>
  </tr>
</table>

## 설치

Clavero는 Chrome 웹 스토어에 없으므로 새 버전은 직접 설치합니다.

<details open>
<summary><b>Chrome, Edge, Brave, Chromium</b></summary>

1. 항상 최신 버전인 [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip)을 다운로드해 계속 보관할 폴더에 압축을 풉니다. 또는 저장소를 복제합니다.
2. `chrome://extensions`를 열고 개발자 모드를 켠 다음 **압축해제된 확장 프로그램을 로드합니다**를 선택해 폴더를 고릅니다(복제했다면 `extension/`).
3. Clavero가 시작 방법을 묻습니다. **Google**, **이메일**, **이 컴퓨터에서만** 중에서 고르세요. 계정에 이미 사본이 있으면 되찾아 옵니다. 없으면 그 자리에서 마스터 비밀번호를 만듭니다. 아무도 대신 복구할 수 없으므로 안전한 곳에 보관하세요.
4. Settings에서 **기본 사용자**(`defaultUsers`)를 입력합니다. 처음에는 비어 있습니다.

</details>

<details>
<summary><b>내 컴퓨터의 파일 사본</b>(선택 사항)</summary>

파일로 사본을 남기려면 **Ajustes**, **Copias**를 열고 **Guardar en Descargas**를 누르세요. Chrome이 권한을 한 번 요청하며, Windows, macOS, Linux 어디에서도 설치할 것은 없습니다. 사본은 다운로드 폴더의 `Clavero/clavero.json`이며, 마스터 비밀번호로 암호화되고 변경할 때마다 갱신됩니다. 되돌리려면 Clavero나 Bitwarden으로 가져오세요. Chrome이 파일마다 저장 위치를 묻도록 설정되어 있다면 먼저 끄세요.

다른 곳에 두려면 **Elegir otra carpeta**를 누르고 외장 드라이브나 문서 폴더 등 원하는 폴더를 고르세요. Chrome이 종료될 때 이 권한을 거둘 수 있으며, 그러면 Clavero에 **Permitir** 버튼이 나타납니다. Chrome이 방문할 때마다 허용하는 선택지를 보여 주면 그것을 고르세요. 그러면 다시 묻지 않습니다. Brave에서는 이 선택지가 보이지 않습니다. Clavero 밖에서 바뀌는 파일을 읽으려면, Linux와 macOS에서 저장소를 복제하고 `./install.sh`를 실행한 뒤([Rust](https://rustup.rs/) 필요) **Escribir una ruta exacta**에 경로를 입력하세요.

| 파일 | 동작 |
| --- | --- |
| `.json`(Bitwarden) | 항상 보관함의 최신 사본이며 Bitwarden 고유 형식에 따라 마스터 비밀번호로 잠기므로 Bitwarden에서도 열 수 있습니다. Clavero는 모든 변경 사항을 여기에 기록합니다. 암호화를 끌 수 있으며, 그러면 파일을 여는 누구나 읽을 수 있습니다. |
| `.csv` | 파일이 바뀌면 다시 읽습니다. Clavero는 이 파일에 쓰지 않습니다. |
| `.hush` | Clavero 자체의 암호화 보관함으로, 읽고 씁니다. Clavero의 이전 이름이 Hush였으며, 예전 사본도 계속 열리도록 이 확장자를 유지합니다. |

</details>

모든 버전과 버전별 새 기능은 [Releases](https://github.com/eyverode/clavero/releases)에 있습니다. 다운로드한 파일을 확인하려면 `SHA256SUMS.txt`와 비교하세요: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

업데이트하려면 폴더의 파일을 새 ZIP의 파일로 교체하고 `chrome://extensions`에서 새로고침을 누르세요. 저장한 내용은 그대로 남습니다.

## 사용법

| 하려는 일 | 방법 |
| --- | --- |
| **로그인 정보 입력** | 페이지를 엽니다. 자동으로 입력되지 않으면 입력란을 클릭하거나 `Ctrl+Shift+L`을 누릅니다. |
| **계정 찾기** | `Ctrl+Shift+Y`, 글자 몇 개, `Enter`. |
| **계정 만들기** | 비밀번호 입력란을 클릭하고 **Generate and save password**를 선택합니다. |
| **카드나 신원 정보 입력** | 입력란의 열쇠를 클릭하거나, 입력을 시작하고 `Tab`을 누릅니다. |
| **카드 번호, 유효기간, CVC 복사** | Clavero를 열고 **Tarjetas**를 선택한 뒤 카드의 버튼을 누릅니다. |
| **기존 비밀번호 가져오기** | 쓰던 관리자에서 내보낸 뒤 Clavero에서 그 파일을 가져옵니다. 그런 다음 파일을 삭제하세요. 암호화되지 않은 텍스트입니다. |
| **2단계 인증 코드 저장** | QR 코드가 있는 페이지에서 Clavero 알림의 **Guardar**를 누릅니다. 알림이 없으면 Clavero를 열고 **Códigos**(코드)를 선택한 뒤 <b>+</b>를 누릅니다. |
| **클라우드 사본 켜기** | Clavero 창이나 **Ajustes**에서 **Continuar con Google** 또는 **Continuar con mi correo**를 누르고 계정을 선택합니다. 복구 코드는 종이에 적어 두세요. |
| **다른 컴퓨터에서 보관함 되찾기** | 그 컴퓨터에 Clavero를 설치하고, 첫 화면에서 같은 계정으로 로그인합니다. |
| **클라우드 없이 가지고 다니기** | 암호화된 `.hush` 파일로 옮깁니다. |

## 보안

보관함은 AES-256-GCM으로 암호화합니다. 키는 Rust/WebAssembly로 구현한 Argon2id(64 MiB, 3회 반복)를 거쳐 마스터 비밀번호에서 만듭니다. 페이지에는 입력 중인 자격 증명 하나만 전달되며, 브라우저가 알려 주는 출처가 일치할 때만 전달됩니다.

[매니페스트](extension/manifest.json)에는 Chrome이 Clavero의 페이지와 백그라운드 프로세스에 연결을 허용하는 외부 주소 네 곳만 적혀 있습니다. `www.googleapis.com`은 암호화된 사본을 내 Drive에 보관합니다. `identitytoolkit.googleapis.com`, `securetoken.googleapis.com`, `firestore.googleapis.com`은 이메일 계정과, Clavero의 이전 이름인 Hush로 만든 예전 사본을 위한 것입니다. 사본이 꺼져 있으면 Clavero는 이 중 어느 것도 사용하지 않습니다.

Google에 요청하는 권한은 [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth) 하나뿐입니다. Clavero 전용 숨김 폴더에만 접근하며, 다른 파일에는 접근하지 않습니다.

사본은 보관함과 같은 키로 암호화된 채 업로드됩니다. 그 키는 복구 코드로도 한 번 더 감싸며, 복구 코드는 한 번만 표시되고 업로드되지 않습니다. 누군가 Google 계정이나 Clavero 서버에 침입하면 암호화된 사본을 내려받아 마스터 비밀번호를 대입해 볼 수 있으므로 긴 비밀번호를 고르세요. 무엇이 저장되고, 누가 볼 수 있으며, 어떻게 삭제하는지는 [개인정보 보호 페이지](https://eyver.top/clavero/privacy/)에 설명되어 있습니다.

## 소스에서 빌드하기

확장 프로그램은 `extension/`에 있는 그대로 실행됩니다. Rust로 작성한 부분은 암호화(WebAssembly)와 로컬 파일을 읽는 프로그램입니다. [Rust 툴체인](https://rustup.rs/)이 필요합니다.

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

QR 판독기, Google 로그인, 읽기 전용 웹사이트는 `cloud/`에서 번들링하며, 프로젝트는 `cloud/config.json`에서 설정합니다. `projectId`와 `driveClient`가 둘 다 비어 있으면 클라우드 없이 빌드되어 어디에도 연결하지 않습니다.

```sh
cd cloud && npm ci && npm run build
```

단위 테스트에는 Node.js 외에 아무것도 필요 없습니다.

```sh
node --test test/*.test.mjs
```

## 참고 사항

- 휴대전화 앱은 없습니다. 웹사이트는 읽기 전용이며 다른 페이지에 입력해 주지 않습니다.
- 시간 기반 코드(TOTP와 Steam)만 지원합니다. 문자 메시지, 푸시 승인, 카운터 기반 코드는 지원하지 않습니다.
- `.json` 파일에는 인증 코드의 키도 들어 있습니다. 암호화를 끄면 그 키가 평문으로 남습니다.
- 외부 보안 감사를 받지 않았습니다. 코드가 공개되어 있어 누구나 검토할 수 있습니다.
- 마스터 비밀번호를 잊었는데 클라우드 사본과 그 복구 코드가 없으면 보관함을 되찾을 수 없습니다.
- Settings와 읽기 전용 웹사이트는 스페인어입니다. 입력란 메뉴는 스페인어와 영어를 지원합니다.
- 양식이 특이한 사이트에서는 작동하지 않을 수 있습니다.

## 기여하기

버그를 발견했거나 Clavero가 입력하지 못하는 사이트가 있나요? 본인의 데이터는 절대 넣지 말고 페이지 주소와 함께 [이슈를 열어 주세요](https://github.com/eyverode/clavero/issues). 풀 리퀘스트를 환영합니다. 방법은 [기여 안내](CONTRIBUTING.md)에 있습니다. 취약점은 [보안 정책](SECURITY.md)에 따라 이슈가 아닌 비공개 경로로 제보해 주세요.

## 라이선스

Clavero는 [MIT](LICENSE) 라이선스를 따릅니다.

## 감사의 말

- 각 로그인 정보가 어느 사이트의 것인지 판별하는 [Public Suffix List](https://publicsuffix.org)(MPL-2.0).
- QR 코드를 읽는 [jsQR](https://github.com/cozmo/jsQR)과 클라우드 사본에 쓰는 [Firebase SDK](https://github.com/firebase/firebase-js-sdk), 둘 다 [Apache 2.0](extension/vendor/jsqr-LICENSE.txt).
- [OFL](extension/ui/clavero-font-OFL.txt)을 따르는 Familjen Grotesk.
- 영상 음악: [Kevin MacLeod](https://incompetech.com/music/royalty-free/)의 “Shiny Tech”, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). 길이를 줄이고 음성 및 효과음과 섞었습니다. 내레이션은 ElevenLabs로 만들었습니다.
- 제품 이름은 각 소유자의 것이며, 이들은 Clavero와 아무 관련이 없습니다.

## 스타 기록

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="스타 기록" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
