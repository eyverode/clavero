<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>Todas as chaves, em uma só mão.</strong></p>
  <p>Senhas e códigos de duas etapas para o Chrome, guardados no seu computador. Funciona sem conta. Ative a cópia criptografada na nuvem só se quiser.</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="Versão mais recente"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Plataformas">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="Licença: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/">Site</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">Baixar</a> ·
    <a href="#recursos">Recursos</a> ·
    <a href="#instalação">Instalação</a> ·
    <a href="#compilar-a-partir-do-código-fonte">Compilar a partir do código-fonte</a> ·
    <a href="https://github.com/eyverode/clavero/issues">Issues</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · <a href="README-ES.md">Español</a> · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · Português · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Clavero, um gerenciador de senhas para o Chrome: todas as chaves, em uma só mão" width="100%">
</p>

## Por que o Clavero

A maioria dos gerenciadores de senhas guarda o seu cofre nos servidores deles e exige uma conta para abri-lo. O Clavero o guarda no seu computador, sem nada para se cadastrar e nada para renovar. Se você quiser um caminho de volta para quando esse computador não existir mais, pode ativar uma cópia que é criptografada antes de sair dele.

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| Preço | **Grátis, sem plano pago** | Plano grátis e Premium pago | Pago, com teste de 14 dias |
| Conta | **Opcional**, Google ou seu e-mail, só para a cópia na nuvem | Obrigatória | Obrigatória |
| Onde o cofre fica | **No seu computador**, mais uma cópia criptografada se você ativar | Na nuvem deles ou em um servidor que você hospeda | Na nuvem deles |
| Códigos de uso único (TOTP) | **Incluídos** | Com o Premium | Incluídos |
| Sincronização entre computadores | Opcional | **Sim** | **Sim** |
| Aplicativo para celular | Não, um site somente leitura | **Sim** | **Sim** |
| Auditoria de segurança externa | Não | **Sim** | **Sim** |

<sub>Verificado em 28 de dezembro de 2026: [planos](https://bitwarden.com/help/password-manager-plans/) e [auditorias](https://bitwarden.com/help/is-bitwarden-audited/) do Bitwarden, [preços](https://1password.com/pricing/password-manager) e [avaliações](https://support.1password.com/security-assessments/) do 1Password. Se você precisa de um aplicativo para celular, o Bitwarden tem um e tem plano grátis.</sub>

| O que faz | Tempo |
| --- | --- |
| Preencher um formulário que aparece tarde | **18 ms** |
| Salvar um login | **20 ms** |
| Abrir com 1.000 logins | **87 ms** |
| Desbloquear, lento de propósito para atrasar tentativas de adivinhação | 233 ms |

<sub>Medido no Chrome no Linux, em um notebook ocioso com um Core i5 de 1 GHz e logins inventados, com a versão 1.2.0 do Hush, o nome anterior do Clavero. Lado a lado, os dois levam o mesmo tempo para abrir.</sub>

## Sumário

- [Por que o Clavero](#por-que-o-clavero)
- [Recursos](#recursos)
- [Demonstração](#demonstração)
- [Capturas de tela](#capturas-de-tela)
- [Instalação](#instalação)
- [Como usar](#como-usar)
- [Segurança](#segurança)
- [Compilar a partir do código-fonte](#compilar-a-partir-do-código-fonte)
- [Observações](#observações)
- [Como contribuir](#como-contribuir)
- [Licença](#licença)
- [Agradecimentos](#agradecimentos)
- [Histórico de estrelas](#histórico-de-estrelas)

## Recursos

**Preenchimento**
- **Preenchimento automático:** preenche logins ao carregar a página, também em formulários de duas etapas, pelo menu dentro da página, pelo menu do botão direito ou com `Ctrl+Shift+L`. Escolhe a conta do seu primeiro usuário padrão.
- **Enquanto você digita:** completa o nome de usuário ou e-mail e adiciona a senha dele. Para cartões e identidades, `Tab` preenche a primeira sugestão.
- **Seus dados:** com uma identidade salva, formulários que pedem nome, endereço, telefone e afins se preenchem sozinhos, mesmo quando os campos não têm rótulo correto. Ele se adapta a cada um: sobrenomes juntos ou separados, data em um campo ou em três, telefone com ou sem código, cidades que carregam depois do estado. Documentos, sua data de nascimento e qualquer cartão esperam o seu clique.
- **A chave no campo:** clique em um campo sobre você e uma pequena chave aparece nele. Um clique preenche todo o formulário. Se o Clavero não conhece um campo, você escolhe o que vai ali e ele lembra para aquele site.
- **Busca rápida:** `Ctrl+Shift+Y`, algumas letras e `Enter`. As contas da página aberta vêm primeiro, e o nome se completa enquanto você digita.
- **Passkeys na hora:** quando um site pede sua passkey, o Clavero a usa sem abrir outra janela. Se você tiver várias, ele as mostra e entra com a de sempre, a menos que escolha outra. Ao criar uma, sugere primeiro a conta em que você está. Dá para desativar nos Ajustes.
- **Passkeys no modo anônimo:** entra com a passkey do seu usuário padrão em sites que pedem uma ao carregar, uma vez por site. Antes, ative "Allow in Incognito" em `chrome://extensions`. Sem passkey, preenche aquela conta.

**Códigos de duas etapas**
- **Salvos a partir da página:** quando um site mostra o QR code, o Clavero se oferece para guardá-lo. Um clique em **Guardar** lê o código, adiciona à conta correspondente e preenche os seis dígitos. Ele pergunta antes se várias contas podem corresponder ou se uma já tem código.
- **Na hora certa:** um anel em volta do ícone se esvazia conforme o código vence, e o próximo aparece antes de você precisar.
- **Sem conexão:** os códigos são calculados no seu computador. A câmera nunca é usada.
- **Na mudança:** a partir de imagens dos QR codes de **Transfer accounts** do Google Authenticator, de uma imagem de qualquer QR code de configuração ou da chave digitada à mão.

**A cópia na nuvem, se você ativar**
- **Criptografada antes:** o cofre inteiro é trancado no seu computador e depois enviado para uma pasta oculta no **seu próprio Google Drive**, dentro do seu próprio espaço. O Google não consegue lê-lo, e o autor do Clavero nem sequer consegue ver que ele existe.
- **Ou com o seu e-mail:** uma única senha mestra abre a conta e criptografa a cópia. O Clavero envia um valor calculado a partir dela, nunca a senha. Essa cópia fica no servidor do Clavero, que vê o seu e-mail, o tamanho e as datas, e não consegue abri-la.
- **Ainda em teste no Google:** por enquanto, o Google só permite ativar a cópia no Drive para contas da lista de teste do Clavero. A conta com o seu e-mail está aberta a todos.
- **Um caminho de volta:** em outro computador, entre com a mesma conta e abra a cópia com a sua senha mestra ou o seu código de recuperação.
- **Vários computadores:** as alterações viajam entre eles. Se dois deles editarem o mesmo item, o Clavero pergunta e mantém as duas versões.
- **Pelo celular:** [claverokey.web.app](https://claverokey.web.app) mostra suas contas e códigos, somente leitura, e fecha depois de dois minutos sem atividade.

**Cadastro**
- **Um clique:** em qualquer campo de senha, a lista termina com **Generate and save password**. Ele preenche a senha e a confirmação, adiciona o nome de usuário se estiver vazio, salva e oferece **Undo**.
- **O próximo usuário da fila:** em um formulário de cadastro, escreve os seus dados e o primeiro dos seus usuários padrão sem conta naquele site. Se o primeiro já tiver uma, pega o segundo, e assim por diante. Formulários de login ficam como estão.
- **Sugestões:** em um formulário de cadastro sem contas salvas, sugere o seu usuário e uma senha, e salva no envio. Isso pode ser desativado nas configurações.
- **Gerador:** senhas, frases-senha e nomes de usuário. Aponta logins fracos, repetidos e em `http`.

**O cofre**
- **Pelo popup:** a chave da página em que você está vem primeiro, em tamanho grande. Filtre por tipo ou favoritos, copie o número, a validade ou o CVC de um cartão com um clique e crie, edite ou exclua sem abrir o cofre.
- **Mais do que senhas:** guarda e usa passkeys, códigos TOTP, cartões, identidades, notas e chaves SSH.
- **Desbloqueio:** com um PIN, ou com impressão digital ou rosto onde o Chrome permitir (Windows Hello, Touch ID). Depois que o Chrome é fechado, o PIN exige antes a senha mestra uma vez.
- **Na mudança:** lê JSON do Bitwarden (simples ou protegido por senha) e CSV, além de Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane e Proton Pass.
- **Ícones dos sites:** lidos do próprio armazenamento do Chrome para os sites que você visitou. Nada é baixado; um site sem ícone ali fica com a letra.

**Aparência**
- **Uma chave para cada conta:** o corte dela vem do nome da conta, nunca da senha, e o ícone do site fica no olho da chave. Você reconhece uma conta antes de lê-la.
- **Liquid Glass:** só na navegação, nos modos claro e escuro, e fica opaco se o seu sistema pedir menos transparência.
- **Movimento e som:** avisos e mudanças são animados e têm som. Os sons podem ser desativados nas configurações; as animações respeitam a opção de reduzir movimento.

## Demonstração

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>26 segundos, em inglês. Começa sem som: ative-o. Com legendas em nove idiomas, no [site](https://eyver.top/clavero/#film).</sub>

## Capturas de tela

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="Bloqueado: a chave grande e o campo da senha mestra" width="100%"><br><sub>Bloqueado: a chave grande e o campo da senha mestra</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="A lista: a chave desta página em tamanho grande, o resto abaixo" width="100%"><br><sub>A lista: a chave desta página em tamanho grande, o resto abaixo</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="Os códigos, cada um com o tempo que lhe resta" width="100%"><br><sub>Os códigos, cada um com o tempo que lhe resta</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="O menu dentro de um campo de uma página" width="100%"><br><sub>O menu dentro de um campo de uma página</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="O Clavero se oferece para salvar um novo login" width="100%"><br><sub>O Clavero se oferece para salvar um novo login</sub></td>
  </tr>
</table>

## Instalação

O Clavero não está na Chrome Web Store, então as novas versões são instaladas à mão.

<details open>
<summary><b>Chrome, Edge, Brave e Chromium</b></summary>

1. Baixe o [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip), sempre a versão mais recente, e descompacte-o em uma pasta que você vai manter. Ou clone o repositório.
2. Abra `chrome://extensions`, ative o modo de desenvolvedor, escolha **Load unpacked** e selecione a pasta (`extension/` se você clonou).
3. O Clavero pergunta como você quer começar: com o **Google**, com o **seu e-mail** ou **só neste computador**. Se a sua conta já tem uma cópia, ele a traz de volta. Se não, você cria ali a sua senha mestra. Ninguém pode recuperá-la por você, então guarde-a em um lugar seguro.
4. Nas configurações, informe o seu **usuário padrão** (`defaultUsers`). Ele vem vazio.

</details>

<details>
<summary><b>Uma cópia em um arquivo no seu computador</b> (opcional)</summary>

Para manter uma cópia em um arquivo, abra **Ajustes**, **Copias** e clique em **Guardar en Descargas**. O Chrome pede permissão uma única vez e não há nada para instalar, no Windows, macOS ou Linux. A cópia é `Clavero/clavero.json`, na sua pasta de downloads, criptografada com a sua senha mestra e atualizada a cada alteração. Para recuperá-la, importe-a no Clavero ou no Bitwarden. Se o Chrome estiver configurado para perguntar onde salvar cada arquivo, desative isso antes.

Para guardá-la em outro lugar, clique em **Elegir otra carpeta** e escolha a pasta que quiser, como um disco externo ou Documentos. O Chrome pode retirar essa permissão ao fechar; nesse caso, o Clavero mostra um botão **Permitir**. Escolha **Permitir em todas as visitas** quando o Chrome oferecer e ele não perguntará de novo. O Brave esconde essa opção. Para ler um arquivo que muda fora do Clavero, no Linux e no macOS clone o repositório, execute `./install.sh` (precisa do [Rust](https://rustup.rs/)) e digite o caminho em **Escribir una ruta exacta**.

| Arquivo | Comportamento |
| --- | --- |
| `.json` (Bitwarden) | Sempre a cópia atual do seu cofre, trancada com a sua senha mestra no formato do próprio Bitwarden, de modo que o Bitwarden também consegue abri-la. O Clavero grava nele cada alteração. Você pode desativar a criptografia; aí qualquer pessoa que abrir o arquivo consegue lê-lo. |
| `.csv` | É lido de novo quando muda. O Clavero nunca grava nele. |
| `.hush` | O cofre criptografado do próprio Clavero, lido e gravado. O Clavero se chamava Hush, e o arquivo mantém essa extensão para que cópias antigas continuem abrindo. |

</details>

Todas as versões, com as novidades de cada uma, estão em [Releases](https://github.com/eyverode/clavero/releases). Para conferir um download, compare-o com `SHA256SUMS.txt`: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

Para atualizar, substitua os arquivos da pasta pelos do novo ZIP e clique em recarregar em `chrome://extensions`. O que você salvou permanece.

## Como usar

| Para… | Faça isto |
| --- | --- |
| **Preencher um login** | Abra a página. Se não preencher, clique no campo ou pressione `Ctrl+Shift+L`. |
| **Encontrar uma conta** | `Ctrl+Shift+Y`, algumas letras e `Enter`. |
| **Criar uma conta** | Clique no campo de senha e escolha **Generate and save password**. |
| **Preencher um cartão ou uma identidade** | Clique na chave do campo, ou comece a digitar e pressione `Tab`. |
| **Copiar o número, a validade ou o CVC de um cartão** | Abra o Clavero, escolha **Tarjetas** e clique no botão do cartão. |
| **Trazer suas senhas** | Exporte-as do seu gerenciador atual e importe o arquivo no Clavero. Depois apague esse arquivo: é texto puro. |
| **Salvar um código de duas etapas** | Na página com o QR code, clique em **Guardar** no aviso do Clavero. Se não houver aviso, abra o Clavero, escolha **Códigos** e clique em **+**. |
| **Ativar a cópia na nuvem** | Clique em **Continuar con Google** ou **Continuar con mi correo**, na janela do Clavero ou em **Ajustes**, e escolha a sua conta. Anote o código de recuperação em papel. |
| **Recuperar o cofre em outro computador** | Instale o Clavero nele e, na primeira tela, entre com a mesma conta. |
| **Levá-lo sem nuvem** | Leve-o em um arquivo `.hush` criptografado. |

## Segurança

O cofre é criptografado com AES-256-GCM. A chave dele é derivada da senha mestra por Argon2id (64 MiB, 3 passadas) em Rust/WebAssembly. As páginas recebem apenas a credencial que está sendo preenchida, e só quando a origem informada pelo navegador corresponde.

O [manifesto](extension/manifest.json) lista os únicos quatro endereços externos aos quais o Chrome permite que as páginas e o processo em segundo plano do Clavero se conectem. `www.googleapis.com` mantém a cópia criptografada no seu Drive. `identitytoolkit.googleapis.com`, `securetoken.googleapis.com` e `firestore.googleapis.com` atendem as contas com e-mail e as cópias antigas feitas com o Hush, o nome anterior do Clavero. O Clavero não usa nenhum deles enquanto a cópia está desativada.

A única permissão que ele pede ao Google é [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth): a própria pasta oculta, e nenhum outro arquivo seu.

A cópia sobe criptografada com a mesma chave do cofre. Essa chave também é protegida com o código de recuperação, que é mostrado uma única vez e nunca é enviado. Quem entrar na sua conta do Google, ou no servidor do Clavero, pode baixar a cópia criptografada e testar senhas mestras nela, então escolha uma longa. A [página de privacidade](https://eyver.top/clavero/privacy/) diz o que é armazenado, quem pode ver e como apagar.

## Compilar a partir do código-fonte

A extensão roda como está em `extension/`. As partes em Rust são a criptografia (WebAssembly) e o programa que lê arquivos locais. Você precisa da [toolchain do Rust](https://rustup.rs/).

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

O leitor de QR, o login do Google e o site somente leitura são empacotados a partir de `cloud/`, com o projeto definido em `cloud/config.json`. Se o `projectId` e o `driveClient` dele estiverem vazios, a compilação não tem nuvem e não se conecta a nada:

```sh
cd cloud && npm ci && npm run build
```

Os testes unitários precisam do Node.js e de mais nada:

```sh
node --test test/*.test.mjs
```

## Observações

- Sem aplicativo para celular. O site é somente leitura e não preenche outras páginas.
- Somente códigos baseados em tempo (TOTP e Steam). Mensagens de texto, aprovações por push e códigos baseados em contador não são compatíveis.
- O arquivo `.json` também guarda as chaves dos seus códigos. Se você desativar a criptografia dele, elas ficam ali em texto puro.
- Sem auditoria de segurança externa. O código é aberto, então qualquer pessoa pode revisá-lo.
- Se você perder a senha mestra e não tiver uma cópia na nuvem com o respectivo código de recuperação, o cofre está perdido.
- As configurações e o site somente leitura estão em espanhol. O menu dos campos está em espanhol e inglês.
- Sites com formulários incomuns podem falhar.

## Como contribuir

Encontrou um bug ou um site em que o Clavero não preenche? [Abra uma issue](https://github.com/eyverode/clavero/issues) com o endereço da página, nunca com os seus dados. Pull requests são bem-vindos. Como fazer isso está no [guia de contribuição](CONTRIBUTING.md). Para relatar uma vulnerabilidade, siga a [política de segurança](SECURITY.md): em particular, nunca em uma issue.

## Licença

O Clavero é distribuído sob a licença [MIT](LICENSE).

## Agradecimentos

- A [Public Suffix List](https://publicsuffix.org) (MPL-2.0), para saber a que site pertence cada login.
- [jsQR](https://github.com/cozmo/jsQR), para ler QR codes, e o [Firebase SDK](https://github.com/firebase/firebase-js-sdk), para a cópia na nuvem, ambos sob a [Apache 2.0](extension/vendor/jsqr-LICENSE.txt).
- Familjen Grotesk, sob a [OFL](extension/ui/clavero-font-OFL.txt).
- Música do filme: “Shiny Tech”, de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), encurtada e mixada com voz e efeitos. Narração feita com ElevenLabs.
- Os nomes de produtos pertencem aos seus donos, que não têm nenhuma relação com o Clavero.

## Histórico de estrelas

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="Histórico de estrelas" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
