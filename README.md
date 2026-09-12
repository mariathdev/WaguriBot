<div align="center">

<img src="docs/brand/banner.svg" alt="NerdBot: bot de Discord para música, dados de RPG e utilidades" width="100%">

Um bot de Discord que toca música, rola dados de RPG e responde pelo servidor.
A marca inteira — nome, cores, logo — sai de um arquivo só.

[![Licença](https://img.shields.io/badge/licen%C3%A7a-MIT-7C3AED)](LICENSE) ![Node](https://img.shields.io/badge/Node-18%2B-A855F7) ![Stack](https://img.shields.io/badge/discord.js%20v14-Lavalink%20v4-2E1065) ![Comandos](https://img.shields.io/badge/comandos-13-1E0F45)

[Trocar a marca](#trocar-a-marca) · [Comandos](#comandos) · [Rodar](#rodar) · [Por dentro](#por-dentro) · [Licença](#licença)

</div>

---

## O que é

Um bot de Discord em Node.js, com **discord.js v14** e **Lavalink v4**, que faz
três coisas: toca música (YouTube, SoundCloud, Spotify), rola dados de RPG com
notação de mesa (`2d6+3`, vantagem, iniciativa) e responde latência e estado do
servidor.

O que o separa de outro bot de música qualquer é que ele foi feito para ser
**entregue a clientes diferentes**. Trocar a identidade visual não passa por
procurar string em comando: é um arquivo, ou nem isso — só variáveis no `.env`.

---

## Trocar a marca

A mesma instalação atende marcas diferentes. Nada de fork por cliente.

```bash
# .env — e é só isso
BRAND_NAME=ACME Bot
BRAND_URL=https://acme.com.br
BRAND_COLOR=#B8860B
```

```
sem .env                        com o .env acima
──────────────────              ──────────────────
NerdBot                         ACME Bot
#7C3AED  (violeta NerdResolve)  #B8860B  (dourado ACME)
```

O que muda: cor e rodapé de **todo** embed, títulos do `/help` e do `/status`,
o cabeçalho do `/roll` e o identificador enviado à API de GIFs.

### As quatro cores

`BRAND` é a identidade e responde pela maioria das respostas. As outras três
são semânticas — mantêm significado em qualquer marca, e por isso raramente
mudam de cliente para cliente.

| Token | Padrão | Onde aparece |
|---|---|---|
| `BRAND_COLOR` | `#7C3AED` | Respostas comuns: fila, ajuda, rolagem, iniciativa |
| `BRAND_COLOR_SUCCESS` | `#22C55E` | Faixa tocando, sessão encerrada, `/status` |
| `BRAND_COLOR_WARNING` | `#F59E0B` | Avisos: sem sessão ativa, nada na fila |
| `BRAND_COLOR_ERROR` | `#EF4444` | Falhas de comando e de reprodução |

Cor inválida não derruba o bot: ele avisa no log e usa o padrão.

### A logo

Substitua os dois arquivos, mantendo os nomes — ou aponte outros caminhos com
`BRAND_LOGO` e `BRAND_BANNER`.

| Arquivo | Para quê |
|---|---|
| `assets/logo.webp` | O símbolo, usado como thumbnail dos embeds |
| `assets/banner.webp` | A arte larga deste README |

Os fontes vetoriais ficam em [`docs/brand/`](docs/brand). `npm run check`
falha se um arquivo referenciado não existir.

> **Quer editar em vez de configurar?** [`src/config/brand.js`](src/config/brand.js)
> é o arquivo que um fork abre primeiro: ele nomeia e colore o produto inteiro,
> e traz no topo o passo a passo. Depois de trocá-lo, `grep -ri nerdbot src/`
> deve achar apenas ele.

---

## Comandos

Todos existem como barra (`/play`) e como prefixo (`!play`).

### Música

| Comando | O que faz |
|---|---|
| `/play` | Toca ou enfileira uma faixa do YouTube, SoundCloud ou Spotify |
| `/pause` · `/resume` | Pausa e retoma |
| `/skip` | Pula a faixa atual |
| `/stop` | Para e limpa a fila |
| `/queue` | Mostra a fila, paginada de 10 em 10 |
| `/disconnect` | Sai do canal de voz |

### Dados de RPG

| Comando | O que faz |
|---|---|
| `/roll` | Rola na notação de mesa: `2d6+3`, `4d6kh3`, `d20` |
| `/initiative` | Abre uma sessão de iniciativa, ou rola a sua |
| `/end` | Encerra a sessão e mostra a ordem dos turnos |

Crítico e falha crítica ganham GIF, se `GIF_API_KEY` estiver configurada.

### Utilidades

| Comando | O que faz |
|---|---|
| `/ping` | Latência |
| `/status` | Tempo no ar, memória e estado |
| `/help` | Lista tudo, montada a partir dos comandos carregados |

---

## Rodar

Você precisa de uma aplicação Discord própria — é grátis, em
[discord.com/developers](https://discord.com/developers/applications).

```bash
git clone https://github.com/nerdresolve/NerdBot.git
cd NerdBot
npm install
cp .env.example .env     # preencha DISCORD_TOKEN, DISCORD_CLIENT_ID, DISCORD_GUILD_ID
```

### Com Docker (Linux, macOS, Windows)

O Lavalink sobe em contêiner, sem instalar Java nem baixar `.jar`.

```bash
docker compose up -d     # Lavalink em 127.0.0.1:2333
npm run deploy           # registra os comandos no seu servidor
npm start
```

Ou de uma vez, que também instala dependências e espera o Lavalink ficar são:

```bash
./start.sh               # Linux e macOS
start.bat                # Windows
```

### Sem Docker

Baixe o [Lavalink v4](https://github.com/lavalink-devs/Lavalink/releases) e o
plugin do YouTube. No Windows, `start.bat` procura em `C:\Lavalink`; aponte
outro lugar com `set LAVALINK_HOME=D:\Lavalink`. Em qualquer sistema:

```bash
java -jar Lavalink.jar
```

O Lavalink escuta apenas em `127.0.0.1` no Compose: ele não deve ficar exposto
à internet.

### Validar

```bash
npm run check
```

Três portões, todos offline e sem token: sintaxe de todo o `src/`, a marca
(cores válidas, imagens presentes) e uma varredura que **falha o build** se
houver credencial em arquivo versionado. É o mesmo comando que o CI roda.

---

## Por dentro

```
src/
  config/
    brand.js        a marca: nome, cores, arquivos. O que um fork edita
    constants.js    limites de dado e de fila; reexporta as cores da marca
    environment.js  lê e valida o .env, avisando o que ficou desligado
  commands/         um arquivo por comando, carregado por varredura de pasta
  events/           handlers do Discord: interação, mensagem, voz, erro
  handlers/         descobrem e registram comandos e eventos
  music/            Lavalink, fila e resolução de links do Spotify
  dice/             sessão de iniciativa e apresentação da rolagem
  utils/            embeds, log, parser de dados, GIFs
lavalink/           application.yml, montado no contêiner
docs/brand/         os vetores da marca
```

Comando novo é arquivo novo em `src/commands/`: o `commandHandler` varre a
pasta e registra o que encontrar, e o `/help` se monta a partir do que foi
carregado. Não há lista central para atualizar.

### Escolhas que valem registro

| Decisão | Por quê |
|---|---|
| **A marca num arquivo, e sobreposta por ambiente** | O arquivo serve ao fork; o ambiente serve à operação. Com as duas camadas, a mesma imagem atende clientes diferentes sem rebuild — e sem ninguém editar comando para trocar uma cor. |
| **Cores semânticas, não decorativas** | `SUCCESS`/`WARNING`/`ERROR` significam a mesma coisa em qualquer marca. Só `BRAND` muda por cliente, então trocar de marca é informar uma cor, não quatro. |
| **Lavalink por Docker** | A versão anterior exigia Java e um `.jar` em `C:\Lavalink`: não rodava fora do Windows. O Compose fixa a versão e o plugin, e prende a porta em `127.0.0.1`. |
| **Varredura de segredo no `check`** | O repositório é público. Um teste que só roda na revisão humana falha na primeira pressa; este falha o CI. |
| **A chave de GIF é mascarada no log** | A API da Klipy recebe a chave no caminho da URL. Sem o mascaramento, uma falha de rede a imprimiria inteira no log. |

---

## Configuração

Nenhum `.env` entra no repositório; `.env.example` é o modelo, com todas as
variáveis vazias e comentadas.

| Grupo | Obrigatório | Sem isso |
|---|---|---|
| `DISCORD_*` | **Sim** | O bot não sobe |
| `BRAND_*` | Não | Usa a identidade NerdResolve |
| `LAVALINK_*` | Para música | Os comandos de música ficam desligados, o resto funciona |
| `SPOTIFY_*` | Não | Links do Spotify não resolvem; YouTube e SoundCloud seguem |
| `GIF_API_KEY` | Não | `/roll` responde sem GIF |

O bot diz no log, ao subir, o que ficou desligado e por quê.

---

## Pendências conhecidas

- **Sem testes automatizados.** `npm run check` valida sintaxe, marca e
  segredos, mas não há teste de unidade do parser de dados — que é a parte com
  regra de verdade (`4d6kh3`, vantagem, explosão) e a que mais mereceria um.
- **A fila mora em memória.** Reiniciar o bot esvazia a fila e encerra as
  sessões de iniciativa abertas.
- **Um nó de Lavalink.** Não há failover: se o nó cai, a música para até o
  `healthCheck` reconectar.
- **`start.bat` não baixa o Lavalink.** Ele verifica e avisa; quem não usa
  Docker baixa o `.jar` e o plugin à mão.

---

## Licença

**MIT.** Veja [LICENSE](LICENSE). Use, modifique, redistribua, inclusive
comercialmente — inclusive com a sua marca no lugar da nossa, que é justamente
o que o projeto foi feito para permitir.

A identidade **NerdResolve** (nome, óculos, violeta) é da NerdResolve: ela vem
como padrão para o bot ter uma cara ao ser clonado, não para ser usada como se
fosse sua. Troque-a, que é um comando.

---

<div align="center">

<img src="docs/brand/logo.png" alt="" width="42">

**NerdBot**, desenvolvido por [NerdResolve](https://nerdresolve.com)

</div>
