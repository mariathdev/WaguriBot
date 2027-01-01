<h1 align="center">
  <img src="docs/images/banner.svg" width="100%" alt="Waguri Bot">
</h1>

<p align="center"><strong>Música, dados e ordem dos turnos para jogar RPG no Discord.</strong></p>
<p align="center">
  <a href="#como-executar">Instalação</a> ·
  <a href="#comandos">Comandos</a> ·
  <a href="#aparência">Aparência</a> ·
  <a href="#configuração">Configuração</a> ·
  <a href="#desenvolvimento">Desenvolvimento</a>
</p>

Entre no canal de voz, escolha uma música com `/play` e abra a rodada com `/initiative`. Cada pessoa pode rolar `2d6+3` sem sair da conversa. O comando `/help` mostra o que está disponível no servidor.

[![Comandos de música, RPG e utilidades na resposta de ajuda](docs/screenshots/example.png)](docs/screenshots/example.png)

<sub>Prévia local da resposta de ajuda. A apresentação final depende do Discord.</sub>

<details>
<summary>Como o bot acompanha uma rodada</summary>

O [comando de iniciativa](src/commands/dice/initiative.js) inicia a rodada. O [estado da sessão](src/dice/initiativeSession.js) registra a ordem e acompanha a vez de cada participante.

</details>

## Como executar

Use Node.js 18 ou superior e npm. [Crie um aplicativo no Discord](https://discord.com/developers/applications) e convide o bot para o servidor. Para tocar música, prepare o Lavalink v4 com Docker Compose ou Java.

```sh
git clone https://github.com/mariathdev/WaguriBot.git
cd WaguriBot
npm ci
cp .env.example .env
```

Preencha `DISCORD_TOKEN`, `DISCORD_CLIENT_ID` e `DISCORD_GUILD_ID` no arquivo `.env`. Para usar áudio, configure também a conexão com o Lavalink e inicie o serviço com `docker compose up -d`.

```sh
npm run deploy
npm start
```

Envie `/ping` no servidor para conferir a latência. Reiniciar o bot limpa a fila e encerra as sessões de iniciativa.

<details>
<summary>Inicialização e instalação manual do Lavalink</summary>

Use `./start.sh` no Linux ou macOS e `start.bat` no Windows. Para iniciar sem Docker, baixe o [Lavalink v4](https://github.com/lavalink-devs/Lavalink/releases) e o plugin do YouTube.

No Windows o script procura o serviço em `C:\Lavalink`. Para alterar esse caminho, use `set LAVALINK_HOME=D:\Lavalink`. Em qualquer sistema, execute na pasta do serviço.

```sh
java -jar Lavalink.jar
```

No Compose, o Lavalink escuta em `127.0.0.1`. Mantenha esse serviço fora da internet pública.

</details>

## Comandos

| Música | Ação |
| --- | --- |
| `/play` | Toca ou coloca na fila uma faixa do YouTube, SoundCloud ou Spotify |
| `/pause` · `/resume` | Pausa e retoma a reprodução |
| `/skip` | Pula a faixa atual |
| `/stop` | Para a reprodução e limpa a fila |
| `/queue` | Exibe dez faixas por página |
| `/disconnect` | Sai do canal de voz |

| Mesa de RPG | Ação |
| --- | --- |
| `/roll` | Rola os dados com expressões como `2d6+3`, `4d6kh3` e `d20` |
| `/initiative` | Abre a sessão ou rola sua iniciativa |
| `/end` | Encerra a sessão e mostra a ordem dos turnos |

| Servidor | Ação |
| --- | --- |
| `/ping` | Mede a latência |
| `/status` | Mostra tempo de atividade, memória e estado do bot |
| `/help` | Lista os comandos carregados |

## Aparência

Escolha o nome e a cor no `.env` e reinicie o bot. Use aspas para preservar o caractere `#`.

```dotenv
BRAND_NAME="Mesa Sete"
BRAND_COLOR="#505055"
```

<details>
<summary>Cores e arquivos de marca</summary>

| Variável | Padrão | Uso |
| --- | --- | --- |
| `BRAND_COLOR` | `#1C1C1C` | Fila, ajuda, dados, iniciativa e estado |
| `BRAND_COLOR_SUCCESS` | `#22C55E` | Música iniciada e sessão encerrada |
| `BRAND_COLOR_WARNING` | `#F59E0B` | Fila vazia ou sessão inativa |
| `BRAND_COLOR_ERROR` | `#EF4444` | Falhas de comando ou reprodução |

Uma cor inválida gera um aviso e o bot usa a cor padrão. A [configuração de marca](src/config/brand.js) reúne o nome, a paleta e as imagens. `BRAND_LOGO` e `BRAND_BANNER` apontam para arquivos locais validados pelo script de verificação. O README usa um [banner próprio](docs/images/banner.svg).

</details>

## Configuração

| Grupo | Sem essa configuração |
| --- | --- |
| `DISCORD_*` | O bot não inicia |
| `BRAND_*` | Usa a identidade da Waguri |
| `LAVALINK_*` | Os comandos de música ficam desativados |
| `SPOTIFY_*` | Links do Spotify ficam indisponíveis. YouTube e SoundCloud continuam funcionando |
| `GIF_API_KEY` | Acertos e falhas críticas aparecem sem GIF |

O registro de inicialização mostra quais funções ficaram inativas e por quê.

## Desenvolvimento

Rode `npm run check` para verificar sintaxe, imagens da marca e credenciais versionadas. Use `node --test` para testar o carregamento dos comandos e a ajuda sem conexão ao Discord.

O [carregador](src/handlers/commandHandler.js) procura arquivos em [src/commands](src/commands). Cada comando exporta `data` e `execute`. Comandos novos entram em utilidades até receberem um grupo. Rode `npm run deploy` de novo quando as definições mudarem.

## Licença

O código segue a [licença MIT](LICENSE). O nome e a identidade visual pertencem à Waguri. Ao distribuir sua versão, use uma identidade própria.

<p align="center"><a href="https://waguri.dev/"><img src="docs/brand/waguri-mark.svg" alt="" width="17" height="19"></a> &nbsp;<sub>Desenvolvido por <a href="https://waguri.dev/">Waguri.dev</a></sub></p>
